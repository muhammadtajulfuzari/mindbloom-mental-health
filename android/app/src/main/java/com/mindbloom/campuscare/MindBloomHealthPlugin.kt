package com.mindbloom.campuscare

import androidx.activity.result.ActivityResultLauncher
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.SleepSessionRecord
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.time.TimeRangeFilter
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

@CapacitorPlugin(name = "MindBloomHealth")
class MindBloomHealthPlugin : Plugin() {
    private val permissions = setOf(
        HealthPermission.getReadPermission(StepsRecord::class),
        HealthPermission.getReadPermission(SleepSessionRecord::class)
    )
    private lateinit var permissionLauncher: ActivityResultLauncher<Set<String>>
    private var pendingCall: PluginCall? = null

    override fun load() {
        permissionLauncher = activity.registerForActivityResult(
            PermissionController.createRequestPermissionResultContract()
        ) { granted ->
            val call = pendingCall ?: return@registerForActivityResult
            pendingCall = null
            if (granted.containsAll(permissions)) readData(call)
            else call.reject("Izin membaca langkah dan tidur belum diberikan di Health Connect.")
        }
    }

    @PluginMethod
    fun read(call: PluginCall) {
        activity.runOnUiThread {
            if (pendingCall != null) {
                call.reject("Permintaan izin Health Connect masih berlangsung.")
                return@runOnUiThread
            }
            try {
                when (HealthConnectClient.getSdkStatus(context)) {
                    HealthConnectClient.SDK_AVAILABLE -> {
                        pendingCall = call
                        permissionLauncher.launch(permissions)
                    }
                    HealthConnectClient.SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED ->
                        call.reject("Pasang atau perbarui Health Connect sebelum impor.")
                    else -> call.reject("Health Connect tidak tersedia di perangkat ini.")
                }
            } catch (error: Exception) {
                pendingCall = null
                call.reject("Gagal meminta izin Health Connect: ${error.localizedMessage}", error)
            }
        }
    }

    private fun readData(call: PluginCall) {
        CoroutineScope(Dispatchers.IO).launch {
            try {
                val client = HealthConnectClient.getOrCreate(context)
                val now = Instant.now()
                val startOfDay = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant()
                val stepResult = client.aggregate(AggregateRequest(
                    metrics = setOf(StepsRecord.COUNT_TOTAL),
                    timeRangeFilter = TimeRangeFilter.between(startOfDay, now)
                ))
                val sleepResult = client.aggregate(AggregateRequest(
                    metrics = setOf(SleepSessionRecord.SLEEP_DURATION_TOTAL),
                    timeRangeFilter = TimeRangeFilter.between(now.minusSeconds(24 * 60 * 60), now)
                ))
                val output = JSObject().put("readAt", now.toString())
                stepResult[StepsRecord.COUNT_TOTAL]?.let { output.put("steps", it) }
                sleepResult[SleepSessionRecord.SLEEP_DURATION_TOTAL]?.let {
                    output.put("sleepHours", it.toMillis().toDouble() / 3600000)
                }
                call.resolve(output)
            } catch (error: Exception) {
                call.reject("Gagal membaca Health Connect: ${error.localizedMessage}", error)
            }
        }
    }
}
