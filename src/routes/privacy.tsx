import { createFileRoute } from '@tanstack/react-router';
import { LegalLayout, LegalSection } from '@/components/LegalLayout';
import { CONFIG } from '@/config';

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 12, 2026">
      <p>
        This Privacy Policy describes how <strong>TomaAI Network</strong> (&quot;TomaAI&quot;, &quot;we&quot;, &quot;us&quot;)
        collects, uses, shares, and protects information when you use{' '}
        <strong>Helix Empire – Play &amp; Earn</strong> and associated services (package:{' '}
        <code className="text-primary">online.viralsnap.helix</code>).
      </p>

      <LegalSection title="Information we collect">
        <ul className="list-disc pl-6 space-y-1">
          <li>Account information: email, username, and sign-in identifiers (email/password or Google Sign-In).</li>
          <li>Gameplay data: stages, JumpPoints, ViralCoins, skins, and challenge participation.</li>
          <li>Purchase data: Google Play product IDs and transaction status (not your full payment card number).</li>
          <li>Advertising data: Android Advertising ID (when permitted) and ad interaction data via Unity Ads.</li>
          <li>Device and technical data: device type, OS, app version, IP address, and crash or performance data.</li>
          <li>Support messages you send to us for help or privacy requests.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use information">
        <ul className="list-disc pl-6 space-y-1">
          <li>Operate accounts and sync gameplay across devices.</li>
          <li>Provide rewards, virtual currency, and core game features.</li>
          <li>Process in-app purchases through Google Play Billing.</li>
          <li>Deliver optional ads and measure ad performance (Unity Ads).</li>
          <li>Prevent fraud, cheating, and abuse; keep the service secure.</li>
          <li>Respond to support and privacy requests.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Sharing with third parties">
        <p>We do not sell personal information. We share data with service providers including:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Supabase — authentication and database storage.</li>
          <li>Unity Ads — optional advertising.</li>
          <li>Google — Google Sign-In and Google Play Billing.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Retention and deletion">
        <p>
          We retain data while your account is active. When you delete your account, we delete or anonymize associated
          personal data within a reasonable period (typically within 30 days), except where limited retention is required
          by law or security needs.
        </p>
        <p>
          Delete in the app: WIN tab → Delete Account. You can also use{' '}
          <a href={CONFIG.ACCOUNT_DELETION_URL} className="text-primary">
            {CONFIG.ACCOUNT_DELETION_URL}
          </a>{' '}
          or email <a href="mailto:tomaaihelp@gmail.com" className="text-primary">tomaaihelp@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use safeguards including HTTPS in transit and access-controlled backend storage. No method of transmission or
          storage is completely secure.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <ul className="list-disc pl-6 space-y-1">
          <li>Request access, correction, or deletion via the contact below.</li>
          <li>Reset or limit ad personalization in Android Settings → Google → Ads.</li>
          <li>Optional ads and purchases are not required for core gameplay.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          Helix Empire is not directed to children under 13. Contact us if you believe a child has provided personal data.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Privacy questions:{' '}
          <a href="mailto:tomaaihelp@gmail.com" className="text-primary">tomaaihelp@gmail.com</a>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}