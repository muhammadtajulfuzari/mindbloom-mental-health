package com.mindbloom.campuscare;

import android.app.Activity;
import android.os.Bundle;
import android.text.util.Linkify;
import android.widget.TextView;

public class HealthPrivacyActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TextView text = new TextView(this);
        text.setPadding(32, 48, 32, 32);
        text.setTextSize(18);
        text.setText("MindBloom meminta izin baca langkah dan tidur hanya saat Anda memilih impor. Kebijakan privasi:\n\nhttps://gist.github.com/muhammadtajulfuzari/fedd0ce17f3854d1c81179c97dc04d33");
        Linkify.addLinks(text, Linkify.WEB_URLS);
        setContentView(text);
    }
}
