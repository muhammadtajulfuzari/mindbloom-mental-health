import SwiftUI
import Capacitor
import HealthKit

class MindBloomBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(MindBloomHealthPlugin())
    }
}

@objc(MindBloomHealthPlugin)
class MindBloomHealthPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "MindBloomHealthPlugin"
    let jsName = "MindBloomHealth"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "read", returnType: CAPPluginReturnPromise)
    ]

    private let store = HKHealthStore()

    @objc func read(_ call: CAPPluginCall) {
        guard HKHealthStore.isHealthDataAvailable(),
              let steps = HKObjectType.quantityType(forIdentifier: .stepCount),
              let sleep = HKObjectType.categoryType(forIdentifier: .sleepAnalysis) else {
            call.reject("Apple Health tidak tersedia di perangkat ini.")
            return
        }

        store.requestAuthorization(toShare: [], read: [steps, sleep]) { [weak self] success, error in
            guard let self = self else { return }
            guard success, error == nil else {
                call.reject("Permintaan Apple Health gagal: \(error?.localizedDescription ?? "tidak tersedia")")
                return
            }

            let now = Date()
            let dayStart = Calendar.current.startOfDay(for: now)
            let stepsPredicate = HKQuery.predicateForSamples(withStart: dayStart, end: now, options: .strictStartDate)
            let query = HKStatisticsQuery(quantityType: steps, quantitySamplePredicate: stepsPredicate, options: .cumulativeSum) { _, result, error in
                if let error = error {
                    call.reject("Gagal membaca langkah: \(error.localizedDescription)")
                    return
                }
                let count = result?.sumQuantity()?.doubleValue(for: .count())
                let sleepStart = now.addingTimeInterval(-24 * 60 * 60)
                let predicate = HKQuery.predicateForSamples(withStart: sleepStart, end: now)
                let sleepQuery = HKSampleQuery(sampleType: sleep, predicate: predicate, limit: HKObjectQueryNoLimit, sortDescriptors: nil) { _, samples, error in
                    if let error = error {
                        call.reject("Gagal membaca tidur: \(error.localizedDescription)")
                        return
                    }
                    let intervals = (samples as? [HKCategorySample] ?? []).filter {
                        [HKCategoryValueSleepAnalysis.asleepUnspecified.rawValue,
                         HKCategoryValueSleepAnalysis.asleepCore.rawValue,
                         HKCategoryValueSleepAnalysis.asleepDeep.rawValue,
                         HKCategoryValueSleepAnalysis.asleepREM.rawValue].contains($0.value)
                    }.map {
                        (start: max($0.startDate, sleepStart), end: min($0.endDate, now))
                    }.filter { $0.end > $0.start }.sorted { $0.start < $1.start }

                    var total: TimeInterval = 0
                    var mergedEnd = sleepStart
                    for interval in intervals where interval.end > mergedEnd {
                        total += interval.end.timeIntervalSince(max(interval.start, mergedEnd))
                        mergedEnd = interval.end
                    }
                    var output: JSObject = ["readAt": ISO8601DateFormatter().string(from: now)]
                    if let count = count { output["steps"] = count }
                    if !intervals.isEmpty { output["sleepHours"] = total / 3600 }
                    call.resolve(output)
                }
                self.store.execute(sleepQuery)
            }
            self.store.execute(query)
        }
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        MindBloomBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}
