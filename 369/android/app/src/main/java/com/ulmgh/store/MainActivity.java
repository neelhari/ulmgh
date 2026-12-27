package com.ulmgh.store;

import android.graphics.Color;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import com.razorpay.Checkout;
import com.razorpay.PaymentData;
import com.razorpay.PaymentResultWithDataListener;
import ee.forgr.capacitor.social.login.ModifiedMainActivityForSocialLoginPlugin;

public class MainActivity extends BridgeActivity implements PaymentResultWithDataListener, ModifiedMainActivityForSocialLoginPlugin {

    @Override
    public void IHaveModifiedTheMainActivityForTheUseWithSocialLoginPlugin() {}

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(RazorpayPlugin.class);
        super.onCreate(savedInstanceState);

        applyUniversalSystemBarInsets();

        // Preload Razorpay Checkout resources for smooth and instantaneous opening
        try {
            Checkout.preload(getApplicationContext());
        } catch (Exception ignored) {}
    }

    private void applyUniversalSystemBarInsets() {
        FrameLayout rootView = findViewById(android.R.id.content);
        if (rootView == null) return;

        rootView.setBackgroundColor(Color.WHITE);
        final View statusBarScrim = new View(this);
        statusBarScrim.setBackgroundColor(Color.parseColor("#FF8500"));
        rootView.addView(statusBarScrim, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.TOP));

        ViewCompat.setOnApplyWindowInsetsListener(rootView, (v, windowInsets) -> {
            Insets sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
            int bottom = Math.max(sysBars.bottom, ime.bottom);

            ViewGroup.LayoutParams scrimLp = statusBarScrim.getLayoutParams();
            if (scrimLp.height != sysBars.top) {
                scrimLp.height = sysBars.top;
                statusBarScrim.setLayoutParams(scrimLp);
            }

            View contentChild = rootView.getChildCount() > 0 && rootView.getChildAt(0) != statusBarScrim
                ? rootView.getChildAt(0)
                : null;
            if (contentChild != null && contentChild.getLayoutParams() instanceof ViewGroup.MarginLayoutParams) {
                ViewGroup.MarginLayoutParams lp = (ViewGroup.MarginLayoutParams) contentChild.getLayoutParams();
                lp.setMargins(sysBars.left, sysBars.top, sysBars.right, bottom);
                contentChild.setLayoutParams(lp);
            } else {
                v.setPadding(sysBars.left, sysBars.top, sysBars.right, bottom);
            }

            return WindowInsetsCompat.CONSUMED;
        });
    }

    @Override
    public void onPaymentSuccess(String razorpayPaymentId, PaymentData paymentData) {
        RazorpayPlugin plugin = RazorpayPlugin.getInstance();
        if (plugin != null) {
            plugin.handlePaymentSuccess(razorpayPaymentId, paymentData);
        }
    }

    @Override
    public void onPaymentError(int code, String response, PaymentData paymentData) {
        RazorpayPlugin plugin = RazorpayPlugin.getInstance();
        if (plugin != null) {
            plugin.handlePaymentError(code, response, paymentData);
        }
    }
}
