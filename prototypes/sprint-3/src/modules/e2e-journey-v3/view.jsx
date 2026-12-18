// Generated from e2e-journey-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $for, $g, $helmet, $t, Ext } from '../../runtime/dc.jsx';

const HEAD = [
  {
    tag: 'META',
    i: 0,
    attrs: { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    text: '',
    outer: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  {
    tag: 'STYLE',
    i: 1,
    attrs: {},
    text: 'body{margin:0;font-family:var(--font-sans,"Manrope"),system-ui,sans-serif} button,input,select,textarea{font-family:inherit} a{color:var(--primary)} a:hover{opacity:.85}',
  },
];

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function E2eJourneyV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext $c={$g(v.shellName)} view="admin" active="journey" tabs={v.tabs} dark={v.dark} onToggleDark={v.toggleDark}>
        {[
          <div key={0} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <section
              aria-label={v.roleTitle}
              style={{
                position: 'relative',
                flex: 'none',
                overflow: 'hidden',
                borderRadius: '28px',
                color: '#fff',
                backgroundColor: '#3b1a6b',
                backgroundImage:
                  "linear-gradient(100deg, rgba(30,10,60,.6) 0%, rgba(30,10,60,.42) 45%, rgba(30,10,60,.12) 100%), url('assets/brand/loyalcore-bg2.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center 55%',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  bottom: '0',
                  width: '640px',
                  maxWidth: '100%',
                  pointerEvents: 'none',
                  background: 'rgba(20,8,45,.34)',
                  WebkitBackdropFilter: 'blur(10px)',
                  backdropFilter: 'blur(10px)',
                  WebkitMaskImage: 'linear-gradient(to left,#000 0%,#000 35%,transparent 100%)',
                  maskImage: 'linear-gradient(to left,#000 0%,#000 35%,transparent 100%)',
                }}
              />{' '}
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '20px 32px',
                  padding: '32px 36px 28px',
                }}
              >
                {' '}
                <div style={{ flex: '1 1 360px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {' '}
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,.8)',
                    }}
                  >
                    {$t(v.eyebrow)}
                  </span>{' '}
                  <h1
                    style={{
                      margin: '0',
                      fontSize: '44px',
                      lineHeight: '52px',
                      fontWeight: '600',
                      letterSpacing: '-0.035em',
                      color: '#fff',
                    }}
                  >
                    {$t(v.roleTitle)}
                  </h1>{' '}
                  <p
                    data-as-tip=""
                    style={{
                      margin: '0',
                      maxWidth: '760px',
                      fontSize: '15px',
                      lineHeight: '24px',
                      color: 'rgba(255,255,255,.9)',
                    }}
                  >
                    {$t(v.roleIntro)}
                  </p>{' '}
                </div>{' '}
              </div>
            </section>
            <nav
              aria-label={v.phaseNavLabel}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '12px',
              }}
            >
              {' '}
              {$for(v, v.phases, 'p', (v) => (
                <>
                  {' '}
                  <a
                    href={v.p?.hash}
                    onClick={v.p?.jump}
                    style={$css(
                      `display: flex; flex-direction: column; gap: 10px; padding: 18px 20px; box-sizing: border-box; border-radius: 22px; text-decoration: none; color: var(--foreground); background: var(--glass-bg); border: 1px solid ${v.p?.navBorder ?? ''}; box-shadow: var(--glass-shadow); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);`,
                    )}
                  >
                    {' '}
                    <span
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}
                    >
                      {' '}
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: '600',
                          letterSpacing: '.04em',
                          textTransform: 'uppercase',
                          color: 'var(--primary)',
                        }}
                      >
                        {$t(v.p?.kicker)}
                      </span>{' '}
                      <span
                        style={$css(
                          `height: 24px; padding: 0 10px; display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; font-size: 12px; font-weight: 500; white-space: nowrap; background: ${v.p?.roleBg ?? ''}; color: ${v.p?.roleFg ?? ''};`,
                        )}
                      >
                        {$t(v.p?.roleLabel)}
                      </span>{' '}
                    </span>{' '}
                    <span
                      style={{ fontSize: '18px', lineHeight: '26px', fontWeight: '600', letterSpacing: '-0.015em' }}
                    >
                      {$t(v.p?.title)}
                    </span>{' '}
                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {' '}
                      <span
                        style={{
                          flex: '1',
                          height: '6px',
                          borderRadius: '999px',
                          background: 'color-mix(in oklch, var(--primary) 12%, transparent)',
                          overflow: 'hidden',
                        }}
                      >
                        <span
                          style={$css(
                            `display: block; height: 100%; width: ${v.p?.pct ?? ''}; border-radius: 999px; background: var(--primary);`,
                          )}
                        />
                      </span>{' '}
                      <span
                        style={{
                          fontSize: '12px',
                          color: 'var(--muted-foreground)',
                          whiteSpace: 'nowrap',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {$t(v.p?.progress)}
                      </span>{' '}
                    </span>{' '}
                  </a>{' '}
                </>
              ))}
            </nav>
            {$for(v, v.phases, 'p', (v) => (
              <>
                <section
                  id={v.p?.anchor}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    scrollMarginTop: '24px',
                    padding: '20px 24px',
                    borderRadius: '20px',
                    background: 'var(--glass-bg)',
                    WebkitBackdropFilter: 'var(--glass-blur)',
                    backdropFilter: 'var(--glass-blur)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: 'var(--glass-shadow)',
                  }}
                >
                  {' '}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: '12px 24px',
                    }}
                  >
                    {' '}
                    <div
                      style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '1 1 360px', minWidth: '0' }}
                    >
                      {' '}
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: '600',
                          letterSpacing: '.04em',
                          textTransform: 'uppercase',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        <>
                          {$t(v.p?.kicker)}
                          {' · '}
                          {$t(v.p?.owner)}
                        </>
                      </span>{' '}
                      <h2
                        style={{
                          margin: '0',
                          fontSize: '22px',
                          lineHeight: '30px',
                          fontWeight: '600',
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {$t(v.p?.title)}
                      </h2>{' '}
                      <p
                        data-as-tip=""
                        style={{
                          margin: '0',
                          maxWidth: '760px',
                          fontSize: '14px',
                          lineHeight: '22px',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        {$t(v.p?.desc)}
                      </p>{' '}
                    </div>{' '}
                    {v.p?.hasCta ? (
                      <>
                        {' '}
                        <a
                          href={v.p?.ctaHref}
                          onClick={v.p?.ctaGo}
                          data-slot="button"
                          data-variant="outline"
                          data-size="sm"
                          style={{
                            borderRadius: '999px',
                            textDecoration: 'none',
                            color: 'var(--foreground)',
                            flex: 'none',
                          }}
                        >
                          {$t(v.p?.cta)}
                        </a>{' '}
                      </>
                    ) : null}{' '}
                  </div>{' '}
                  {v.p?.mine ? (
                    <>
                      {' '}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '16px' }}>
                        {' '}
                        {$for(v, v.p?.cards, 't', (v) => (
                          <>
                            {' '}
                            <article
                              style={$css(
                                `grid-column: span ${v.t?.span ?? ''}; display: flex; flex-direction: column; gap: 12px; padding: 22px 24px 20px; min-height: 340px; box-sizing: border-box; border-radius: 22px; background: var(--glass-bg); border: 1px solid var(--glass-border); box-shadow: var(--glass-shadow); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur);`,
                              )}
                            >
                              {' '}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '12px',
                                }}
                              >
                                {' '}
                                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--muted-foreground)' }}>
                                  {$t(v.t?.kicker)}
                                </span>{' '}
                                <button
                                  data-slot="toggle"
                                  type="button"
                                  onClick={v.t?.toggle}
                                  aria-pressed={v.t?.done}
                                  title={v.t?.toggleTip}
                                  style={$css(
                                    `height: 26px; padding: 0 10px 0 6px; display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; cursor: pointer; font-size: 12px; font-weight: 500; border: 1px solid ${v.t?.chkBorder ?? ''}; background: ${v.t?.chkBg ?? ''}; color: ${v.t?.chkFg ?? ''};`,
                                  )}
                                >
                                  {' '}
                                  <span
                                    style={$css(
                                      `width: 14px; height: 14px; flex: none; background: currentColor; -webkit-mask: ${v.t?.chkMask ?? ''}; mask: ${v.t?.chkMask ?? ''};`,
                                    )}
                                  />
                                  {$t(v.t?.chkLabel)}
                                </button>{' '}
                              </div>{' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                {' '}
                                <h3
                                  style={{
                                    margin: '0',
                                    fontSize: '18px',
                                    lineHeight: '26px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {$t(v.t?.title)}
                                </h3>{' '}
                                <p
                                  data-as-tip=""
                                  style={{
                                    margin: '0',
                                    fontSize: '14px',
                                    lineHeight: '22px',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {$t(v.t?.desc)}
                                </p>{' '}
                              </div>{' '}
                              <div
                                style={{
                                  position: 'relative',
                                  flex: '1',
                                  minHeight: '140px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                {' '}
                                {v.t?.hasImg ? (
                                  <>
                                    <img
                                      src={v.t?.img}
                                      alt={v.t?.imgAlt}
                                      style={{
                                        width: '240px',
                                        height: '240px',
                                        margin: '-20px 0',
                                        objectFit: 'contain',
                                        display: 'block',
                                      }}
                                    />
                                  </>
                                ) : null}{' '}
                                {v.t?.noImg ? (
                                  <>
                                    {' '}
                                    <div
                                      style={{
                                        width: '132px',
                                        height: '112px',
                                        borderRadius: '18px',
                                        border: '1.5px dashed color-mix(in oklch, var(--primary) 40%, var(--border))',
                                        background: 'color-mix(in oklch, var(--background) 82%, transparent)',
                                        boxShadow: 'var(--shadow-lg)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      {' '}
                                      <span
                                        style={{
                                          width: '40px',
                                          height: '40px',
                                          borderRadius: '12px',
                                          background: 'color-mix(in oklch, var(--primary) 12%, transparent)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}
                                      >
                                        {' '}
                                        <span
                                          style={$css(
                                            `width: 22px; height: 22px; background: var(--primary); -webkit-mask: ${v.t?.mask ?? ''}; mask: ${v.t?.mask ?? ''};`,
                                          )}
                                        />
                                      </span>{' '}
                                    </div>{' '}
                                  </>
                                ) : null}{' '}
                                <span
                                  style={{
                                    position: 'absolute',
                                    left: '4%',
                                    top: '22%',
                                    transform: 'rotate(-5deg)',
                                    height: '34px',
                                    padding: '0 12px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    borderRadius: '999px',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    whiteSpace: 'nowrap',
                                    background: 'var(--background)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-md)',
                                  }}
                                >
                                  {' '}
                                  <span
                                    style={$css(
                                      `width: 16px; height: 16px; flex: none; background: var(--primary); -webkit-mask: ${v.t?.c1Mask ?? ''}; mask: ${v.t?.c1Mask ?? ''};`,
                                    )}
                                  />
                                  {$t(v.t?.c1)}
                                </span>{' '}
                                <span
                                  style={{
                                    position: 'absolute',
                                    right: '4%',
                                    bottom: '16%',
                                    transform: 'rotate(4deg)',
                                    height: '34px',
                                    padding: '0 12px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    borderRadius: '999px',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    whiteSpace: 'nowrap',
                                    background: 'var(--background)',
                                    border: '1px solid var(--border)',
                                    boxShadow: 'var(--shadow-md)',
                                  }}
                                >
                                  {' '}
                                  <span
                                    style={$css(
                                      `width: 8px; height: 8px; border-radius: 999px; flex: none; background: var(--status-${v.t?.c2Tone ?? ''}-dot);`,
                                    )}
                                  />
                                  {$t(v.t?.c2)}
                                </span>{' '}
                              </div>{' '}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '12px',
                                }}
                              >
                                {' '}
                                <a
                                  href={v.t?.href}
                                  onClick={v.t?.go}
                                  data-slot="button"
                                  data-variant="outline"
                                  data-size="sm"
                                  style={{ borderRadius: '999px', textDecoration: 'none', color: 'var(--foreground)' }}
                                >
                                  {$t(v.t?.cta)}
                                </a>{' '}
                                <span
                                  style={{ fontSize: '12px', color: 'var(--muted-foreground)', whiteSpace: 'nowrap' }}
                                >
                                  {$t(v.t?.module)}
                                </span>{' '}
                              </div>{' '}
                            </article>{' '}
                          </>
                        ))}{' '}
                      </div>{' '}
                    </>
                  ) : null}{' '}
                  {v.p?.notMine ? (
                    <>
                      {' '}
                      <ol
                        style={{
                          listStyle: 'none',
                          margin: '0',
                          padding: '0',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
                          gap: '12px',
                        }}
                      >
                        {' '}
                        {$for(v, v.p?.cards, 't', (v) => (
                          <>
                            {' '}
                            <li
                              style={{
                                display: 'flex',
                                gap: '14px',
                                padding: '16px 18px',
                                boxSizing: 'border-box',
                                borderRadius: '20px',
                                background: 'color-mix(in oklch, var(--glass-bg) 70%, transparent)',
                                border: '1px solid var(--glass-border)',
                                backdropFilter: 'var(--glass-blur)',
                                WebkitBackdropFilter: 'var(--glass-blur)',
                              }}
                            >
                              {' '}
                              <span
                                aria-hidden="true"
                                style={$css(
                                  `width: 28px; height: 28px; flex: none; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; background: ${v.t?.numBg ?? ''}; color: ${v.t?.numFg ?? ''};`,
                                )}
                              >
                                {' '}
                                {v.t?.ro ? (
                                  <>
                                    <span
                                      style={$css(
                                        `width: 14px; height: 14px; background: currentColor; -webkit-mask: ${v.t?.chkMask ?? ''}; mask: ${v.t?.chkMask ?? ''};`,
                                      )}
                                    />
                                  </>
                                ) : null}
                                {v.t?.notRo ? <>{$t(v.t?.n)}</> : null}
                              </span>{' '}
                              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                {' '}
                                <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                  {$t(v.t?.title)}
                                </span>{' '}
                                <span
                                  data-as-tip=""
                                  style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                                >
                                  {$t(v.t?.desc)}
                                </span>{' '}
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontSize: '12px',
                                    fontWeight: '500',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  <span
                                    style={$css(
                                      `width: 6px; height: 6px; border-radius: 999px; background: var(--status-${v.t?.roTone ?? ''}-dot);`,
                                    )}
                                  />
                                  {$t(v.t?.roLabel)}
                                </span>{' '}
                              </span>{' '}
                            </li>{' '}
                          </>
                        ))}{' '}
                      </ol>{' '}
                    </>
                  ) : null}
                </section>
              </>
            ))}
          </div>,
        ]}
      </Ext>
    </>
  );
}
