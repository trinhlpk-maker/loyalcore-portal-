// Generated from login-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $chk, $css, $for, $helmet, $t, $val, Ext } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import head1 from './head-1.css?raw';

const HEAD = [
  {
    tag: 'META',
    i: 0,
    attrs: { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    text: '',
    outer: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  { tag: 'STYLE', i: 1, attrs: {}, text: head1 },
];

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function LoginV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <div
        className={v.rootCls}
        style={{
          minHeight: '100vh',
          boxSizing: 'border-box',
          padding: '0',
          display: 'flex',
          background: 'var(--background)',
        }}
      >
        <div style={{ flex: '1', minWidth: '0', display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
          {' '}
          <div
            style={{
              flex: '1 1 480px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              padding: '28px 36px 36px',
              boxSizing: 'border-box',
            }}
          >
            {' '}
            <div
              style={{
                flex: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              {' '}
              <img src={v.logoSrc} alt="LoyalCore" style={{ height: '26px', width: 'auto', display: 'block' }} />{' '}
              <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  role="group"
                  aria-label={v.L?.langGroup}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    height: '52px',
                    padding: '6px 10px',
                    boxSizing: 'border-box',
                    borderRadius: '999px',
                    background: 'var(--glass-bg, var(--background))',
                    border: '1px solid var(--glass-border, var(--border))',
                    boxShadow: 'var(--glass-shadow, none)',
                  }}
                >
                  {$for(v, v.langs, 'l', (v) => (
                    <>
                      <button
                        type="button"
                        aria-pressed={v.l?.on}
                        onClick={v.l?.go}
                        style={$css(
                          `height:32px;padding:0 10px;border-radius:999px;border:none;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;background:${v.l?.bg ?? ''};color:${v.l?.fg ?? ''}`,
                        )}
                      >
                        {$t(v.l?.t)}
                      </button>
                    </>
                  ))}
                </div>
                <div
                  role="group"
                  aria-label={v.L?.themeGroup}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    height: '52px',
                    padding: '6px',
                    boxSizing: 'border-box',
                    borderRadius: '999px',
                    background: 'var(--glass-bg, var(--background))',
                    border: '1px solid var(--glass-border, var(--border))',
                    boxShadow: 'var(--glass-shadow, none)',
                  }}
                >
                  {$for(v, v.themes, 't', (v) => (
                    <>
                      <button
                        type="button"
                        aria-label={v.t?.label}
                        title={v.t?.label}
                        aria-pressed={v.t?.on}
                        onClick={v.t?.go}
                        style={$css(
                          `width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:999px;border:none;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''}`,
                        )}
                      >
                        <Ext $c={DS.Icon} name={v.t?.icon} />
                      </button>
                    </>
                  ))}
                </div>
              </div>{' '}
            </div>{' '}
            <div
              style={{
                flex: '1',
                minWidth: '0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '8px 0',
              }}
            >
              {' '}
              <form
                novalidate=""
                onSubmit={v.submit}
                style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '18px' }}
              >
                {' '}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    textAlign: 'center',
                  }}
                >
                  {' '}
                  <span
                    data-lg-ic=""
                    aria-hidden="true"
                    style={{
                      width: '56px',
                      height: '56px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)',
                    }}
                  >
                    <Ext $c={DS.Icon} name="shield" />
                  </span>{' '}
                  <h1
                    style={{
                      margin: '0',
                      fontSize: '26px',
                      lineHeight: '34px',
                      fontWeight: '600',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {$t(v.L?.title)}
                  </h1>{' '}
                  <span style={{ fontSize: '14px', lineHeight: '21px', color: 'var(--muted-foreground)' }}>
                    {$t(v.L?.sub)}
                  </span>{' '}
                </div>{' '}
                {v.hasErr ? (
                  <>
                    <div
                      role="alert"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'var(--status-danger-bg)',
                        border: '1px solid var(--status-danger-border)',
                        color: 'var(--status-danger-fg)',
                        fontSize: '13px',
                        lineHeight: '20px',
                      }}
                    >
                      <span aria-hidden="true" style={{ flex: 'none', display: 'flex', marginTop: '2px' }}>
                        <Ext $c={DS.Icon} name="triangle-alert" />
                      </span>
                      <span>{$t(v.err)}</span>
                    </div>
                  </>
                ) : null}{' '}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                  {' '}
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <label htmlFor="lg-email" style={{ fontSize: '13px', lineHeight: '19px', fontWeight: '500' }}>
                      {$t(v.L?.email)}
                    </label>
                    {v.s3 ? (
                      <>
                        <span
                          role="img"
                          tabindex="0"
                          aria-label={v.domTip}
                          data-info-tip={v.domTip}
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </>
                    ) : null}
                  </span>{' '}
                  <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                    {' '}
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        display: 'flex',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      <Ext $c={DS.Icon} name="mail" />
                    </span>{' '}
                    <input
                      id="lg-email"
                      data-slot="input"
                      type="email"
                      autocomplete="username"
                      value={$val(v.email)}
                      onChange={v.setEmail}
                      placeholder="name@company.com"
                      aria-invalid={v.emailBad}
                      style={$css(
                        `width:100%;height:46px;border-radius:14px;padding:0 16px 0 44px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.emailBd ?? ''};font-size:14px`,
                      )}
                    />{' '}
                  </span>{' '}
                </div>{' '}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                  {' '}
                  <label htmlFor="lg-pw" style={{ fontSize: '13px', lineHeight: '19px', fontWeight: '500' }}>
                    {$t(v.L?.pw)}
                  </label>{' '}
                  <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                    {' '}
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        display: 'flex',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      <Ext $c={DS.Icon} name="lock" />
                    </span>{' '}
                    <input
                      id="lg-pw"
                      data-slot="input"
                      type={v.pwType}
                      autocomplete="current-password"
                      value={$val(v.pw)}
                      onChange={v.setPw}
                      placeholder={v.L?.pwPh}
                      aria-invalid={v.pwBad}
                      style={$css(
                        `width:100%;height:46px;border-radius:14px;padding:0 48px 0 44px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.pwBd ?? ''};font-size:14px`,
                      )}
                    />{' '}
                    <button
                      type="button"
                      aria-label={v.pwLabel}
                      aria-pressed={v.pwShown}
                      onClick={v.togglePw}
                      style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '999px',
                        border: '0',
                        background: 'transparent',
                        color: 'var(--muted-foreground)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Ext $c={DS.Icon} name={v.pwIcon} />
                    </button>{' '}
                  </span>{' '}
                </div>{' '}
                {v.notS3 ? (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                      {' '}
                      <label htmlFor="lg-role" style={{ fontSize: '13px', lineHeight: '19px', fontWeight: '500' }}>
                        {'Sign in as '}
                        <span style={{ fontWeight: '400', color: 'var(--muted-foreground)' }}>{'· demo'}</span>
                      </label>{' '}
                      <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                        {' '}
                        <select
                          id="lg-role"
                          data-slot="native-select"
                          value={$val(v.role)}
                          onChange={v.setRole}
                          style={{
                            width: '100%',
                            height: '46px',
                            borderRadius: '14px',
                            padding: '0 40px 0 16px',
                            boxSizing: 'border-box',
                            appearance: 'none',
                            WebkitAppearance: 'none',
                            backgroundColor: 'var(--background)',
                            color: 'var(--foreground)',
                            border: '1px solid var(--input, var(--border))',
                            fontSize: '14px',
                            cursor: 'pointer',
                          }}
                        >
                          {$for(v, v.roles, 'r', (v) => (
                            <>
                              <option value={$val(v.r?.v)}>{$t(v.r?.t)}</option>
                            </>
                          ))}
                        </select>{' '}
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            right: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            display: 'flex',
                            color: 'var(--muted-foreground)',
                            pointerEvents: 'none',
                          }}
                        >
                          <Ext $c={DS.Icon} name="chevron-down" />
                        </span>{' '}
                      </span>{' '}
                    </div>
                  </>
                ) : null}
                {v.hasWho ? (
                  <>
                    <div
                      role="status"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 18px',
                        borderRadius: '999px',
                        background: 'color-mix(in oklab, var(--primary) 8%, var(--card))',
                        border: '1px solid color-mix(in oklab, var(--primary) 22%, var(--border))',
                        fontSize: '13px',
                        lineHeight: '19px',
                      }}
                    >
                      <span aria-hidden="true" style={{ flex: 'none', display: 'flex', color: 'var(--primary)' }}>
                        <Ext $c={DS.Icon} name="badge-check" />
                      </span>
                      <span>
                        <>{$t(v.L?.as)} </>
                        <strong style={{ fontWeight: '600' }}>{$t(v.who)}</strong>
                      </span>
                    </div>
                  </>
                ) : null}{' '}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px 12px',
                  }}
                >
                  {' '}
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={$chk(v.remember)}
                      onChange={v.toggleRemember}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--primary)', cursor: 'pointer' }}
                    />
                    {$t(v.L?.remember)}
                  </label>{' '}
                  <a
                    href="#"
                    onClick={v.forgot}
                    style={{ fontSize: '14px', fontWeight: '500', textDecoration: 'none' }}
                  >
                    {$t(v.L?.forgot)}
                  </a>{' '}
                </div>{' '}
                <button
                  type="submit"
                  data-slot="button"
                  data-variant="default"
                  onClick={v.submit}
                  style={{
                    width: '100%',
                    height: '46px',
                    borderRadius: '999px',
                    border: '0',
                    background: 'var(--primary)',
                    color: 'var(--primary-foreground, #fff)',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  {$t(v.L?.login)}
                </button>{' '}
                <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ flex: '1', height: '1px', background: 'var(--border)' }} />
                  <span style={{ fontSize: '12px', color: 'var(--muted-foreground)', whiteSpace: 'nowrap' }}>
                    {$t(v.L?.orWith)}
                  </span>
                  <span style={{ flex: '1', height: '1px', background: 'var(--border)' }} />
                </div>{' '}
                <button
                  type="button"
                  data-slot="button"
                  data-variant="outline"
                  onClick={v.google}
                  style={{
                    width: '100%',
                    height: '46px',
                    borderRadius: '999px',
                    padding: '0 18px',
                    border: '1px solid var(--border)',
                    background: 'var(--background)',
                    color: 'var(--foreground)',
                    fontSize: '15px',
                    fontWeight: '500',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src="assets/logos/sso/google.png"
                    alt=""
                    aria-hidden="true"
                    style={{ width: '20px', height: '20px', flex: 'none', display: 'block' }}
                  />
                  {$t(v.L?.google)}
                </button>{' '}
              </form>{' '}
            </div>{' '}
            <span
              style={{
                flex: 'none',
                textAlign: 'center',
                fontSize: '13px',
                lineHeight: '19px',
                color: 'var(--muted-foreground)',
              }}
            >
              {$t(v.L?.noAcc)}
            </span>{' '}
          </div>{' '}
          <div
            data-lg-art=""
            style={{
              flex: '1 1 440px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              margin: '16px',
              padding: '36px 32px',
              boxSizing: 'border-box',
              borderRadius: '28px',
              overflow: 'hidden',
              color: '#fff',
              background:
                'radial-gradient(70% 55% at 50% 52%, rgba(40,14,82,.55) 0%, transparent 70%), linear-gradient(180deg, rgba(24,8,52,.55) 0%, rgba(24,8,52,.1) 30%, rgba(24,8,52,.1) 70%, rgba(24,8,52,.6) 100%), #2a0f57 url(assets/brand/loyalcore-bg2.png) center/cover no-repeat',
            }}
          >
            {' '}
            <h2
              style={{
                margin: '0',
                maxWidth: '420px',
                textAlign: 'center',
                fontSize: '27px',
                lineHeight: '36px',
                fontWeight: '600',
                letterSpacing: '-0.02em',
                color: '#fff',
              }}
            >
              <>{$t(v.sl?.t1)} </>
              <span style={{ color: '#d9c2ff' }}>{$t(v.sl?.t2)}</span>
            </h2>{' '}
            <div
              aria-hidden="true"
              style={{ position: 'relative', width: 'min(420px,100%)', aspectRatio: '1/1', flex: 'none' }}
            >
              {' '}
              {$for(v, v.rings, 'g', (v) => (
                <>
                  <span
                    data-lg-ring=""
                    style={$css(
                      `--o:${v.g?.o ?? ''};position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${v.g?.s ?? ''};height:${v.g?.s ?? ''};border-radius:999px;box-sizing:border-box;border:3px solid rgba(255,255,255,${v.g?.a ?? ''})`,
                    )}
                  />
                </>
              ))}{' '}
              <span
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%,-50%)',
                  width: '96px',
                  height: '96px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {v.sl?.c1 ? (
                  <>
                    <svg
                      viewBox="0 0 394 454"
                      width="72"
                      height="83"
                      aria-hidden="true"
                      style={{ filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.45))' }}
                    >
                      <path
                        d="M353.994 317.811V317.822L196.648 408.633L39.2924 317.822V136.178L196.648 45.3671L314.668 113.489L353.961 90.8L196.648 0L0 113.5V340.5L196.648 454L393.286 340.5V295.122L353.994 317.811Z"
                        fill="#ffffff"
                      />
                      <path
                        d="M353.994 226.999L196.649 317.81L78.6729 249.721V295.088L196.649 363.177L393.286 249.677V204.299L353.994 226.988V226.999Z"
                        fill="#d9c2ff"
                      />
                      <path
                        d="M353.994 136.178L196.649 227L78.6729 158.911V204.267L196.649 272.356L393.286 158.856V113.489L353.994 136.167V136.178Z"
                        fill="#d9c2ff"
                      />
                    </svg>
                  </>
                ) : null}
                {v.sl?.c2 ? (
                  <>
                    <img
                      src="assets/illustrations/login/wallet.gif"
                      alt=""
                      aria-hidden="true"
                      data-ds-new="Ảnh động slide (15/12/2026)"
                      style={{
                        width: '132px',
                        height: '132px',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.45))',
                      }}
                    />
                  </>
                ) : null}
                {v.sl?.c3 ? (
                  <>
                    <img
                      src="assets/illustrations/login/discount-voucher.gif"
                      alt=""
                      aria-hidden="true"
                      data-ds-new="Ảnh động slide (15/12/2026)"
                      style={{
                        width: '132px',
                        height: '132px',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.45))',
                      }}
                    />
                  </>
                ) : null}
              </span>{' '}
              {$for(v, v.sl?.nodes, 'n', (v) => (
                <>
                  <span
                    style={$css(
                      `position:absolute;left:${v.n?.x ?? ''};top:${v.n?.y ?? ''};transform:translate(-50%,-50%);width:${v.n?.s ?? ''};height:${v.n?.s ?? ''};transition:left .7s cubic-bezier(.4,0,.2,1), top .7s cubic-bezier(.4,0,.2,1), width .7s ease, height .7s ease;border-radius:999px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.28)`,
                    )}
                  >
                    <Ext $c={DS.Icon} name={v.n?.i} />
                  </span>
                </>
              ))}{' '}
            </div>{' '}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%' }}>
              {' '}
              <p
                style={{
                  margin: '0',
                  maxWidth: '420px',
                  textAlign: 'center',
                  fontSize: '14px',
                  lineHeight: '22px',
                  color: 'rgba(255,255,255,.78)',
                }}
              >
                {$t(v.sl?.cap)}
              </p>{' '}
              <div role="tablist" aria-label={v.L?.hl} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {' '}
                {$for(v, v.dots, 'd', (v) => (
                  <>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={v.d?.on}
                      aria-label={v.d?.label}
                      onClick={v.d?.go}
                      style={$css(
                        `height:6px;width:${v.d?.w ?? ''};border-radius:999px;border:0;padding:0;background:${v.d?.bg ?? ''};cursor:pointer;transition:width .25s ease, background .25s ease`,
                      )}
                    />
                  </>
                ))}{' '}
              </div>{' '}
            </div>{' '}
          </div>
        </div>
      </div>
    </>
  );
}
