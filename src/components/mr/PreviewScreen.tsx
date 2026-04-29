type PreviewScreenProps = {
  trackTitle?: string;
  onBack?: () => void;
  onReRecord?: () => void;
  onSubmit?: () => void;
};

export default function PreviewScreen({
  trackTitle = 'KOKO Official Track 01',
  onBack,
  onReRecord,
  onSubmit,
}: PreviewScreenProps) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#05050a',
        color: '#ffffff',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '480px',
          minHeight: '100vh',
          position: 'relative',
          background:
            'linear-gradient(180deg, rgba(10,10,16,1) 0%, rgba(16,16,24,1) 45%, rgba(8,8,12,1) 100%)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '140px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 70%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '250px',
            background:
              'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.30) 35%, rgba(0,0,0,0.78) 100%)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 16px 10px',
          }}
        >
          <button
            onClick={onBack}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#ffffff',
              fontSize: '28px',
              cursor: 'pointer',
              lineHeight: 1,
              padding: 0,
            }}
          >
            ←
          </button>

          <div
            style={{
              fontSize: '16px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
            }}
          >
            Preview
          </div>

          <div style={{ width: '28px', height: '28px' }} />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '32px',
          }}
        >
          <div
            style={{
              width: '80%',
              aspectRatio: '9 / 14',
              borderRadius: '28px',
              border: '1.5px solid rgba(255,255,255,0.18)',
              background:
                'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.10), transparent 28%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
              boxShadow:
                'inset 0 0 0 1px rgba(255,255,255,0.06), 0 12px 34px rgba(0,0,0,0.42)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                textAlign: 'center',
                padding: '24px',
                color: 'rgba(255,255,255,0.80)',
              }}
            >
              <div
                style={{
                  width: '84px',
                  height: '84px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '34px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
                }}
              >
                ▶
              </div>

              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.4,
                }}
              >
                Recorded video preview
              </div>

              <div
                style={{
                  fontSize: '14px',
                  lineHeight: 1.5,
                  opacity: 0.78,
                  maxWidth: '260px',
                }}
              >
                User can review the performance before uploading
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '110px',
            zIndex: 2,
            padding: '0 24px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              opacity: 0.76,
              marginBottom: '8px',
            }}
          >
            Performance ready
          </div>

          <div
            style={{
              fontSize: '20px',
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: '6px',
            }}
          >
            {trackTitle}
          </div>

          <div
            style={{
              fontSize: '14px',
              opacity: 0.72,
              lineHeight: 1.5,
            }}
          >
            Check your video, then re-record or submit.
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '34px',
            zIndex: 2,
            display: 'flex',
            gap: '12px',
            padding: '0 20px',
          }}
        >
          <button
            onClick={onReRecord}
            style={{
              flex: 1,
              height: '58px',
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(255,255,255,0.08)',
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: 700,
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            Re-record
          </button>

          <button
            onClick={onSubmit}
            style={{
              flex: 1.3,
              height: '58px',
              borderRadius: '18px',
              border: 'none',
              background: '#ff2b54',
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 10px 24px rgba(255,43,84,0.34)',
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
