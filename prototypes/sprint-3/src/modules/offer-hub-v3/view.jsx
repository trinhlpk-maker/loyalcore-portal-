// Generated from offer-hub-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import OfferCreateV3 from '../offer-create-v3/index.js';
import head1 from './head-1.css?raw';
import head2 from './head-2.css?raw';
import head4 from './head-4.css?raw';
import head5 from './head-5.css?raw';
import head7 from './head-7.css?raw';

const HEAD = [
  { tag: 'TITLE', i: 0, attrs: {}, text: 'Offer Hub' },
  { tag: 'STYLE', i: 1, attrs: {}, text: head1 },
  { tag: 'STYLE', i: 2, attrs: {}, text: head2 },
  {
    tag: 'STYLE',
    i: 3,
    attrs: { 'data-oh-ev-bar': '' },
    text: '[data-oh-ev] [data-tb-bar]{padding:16px 24px!important;margin:0!important;box-sizing:border-box}',
  },
  { tag: 'STYLE', i: 4, attrs: { 'data-ub-lg': '' }, text: head4 },
  { tag: 'STYLE', i: 5, attrs: { 'data-ub-bento': '' }, text: head5 },
  {
    tag: 'STYLE',
    i: 6,
    attrs: { 'data-ub-bento-n': '' },
    text: '[data-bc-n="5"]>:first-child{grid-column:1;grid-row:1/span 2}@container (max-width:860px){[data-bc-n="5"]>:first-child{grid-column:1/-1!important}}',
  },
  { tag: 'STYLE', i: 7, attrs: { 'data-ub-dw-kit': '' }, text: head7 },
];
const P0 = $pseudo('hover', 'color:var(--foreground)');
const P1 = $pseudo('hover', 'background:var(--muted)');
const P2 = $pseudo('hover', 'background:var(--accent, var(--muted))');
const P3 = $pseudo('hover', 'color:var(--primary)');
const P4 = $pseudo('hover', 'background:color-mix(in oklab, var(--primary) 18%, transparent)');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function OfferHubV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext
        $c={$g(v.shellName)}
        view="admin"
        active="offers"
        tabs={v.shellTabs}
        dark={v.dark}
        onToggleDark={v.toggleDark}
      >
        {[
          <div key={0} data-screen-label="Offers" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {v.dOpen ? (
              <>
                <div data-screen-label="Offer detail" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {' '}
                  <nav aria-label="Breadcrumb" style={{ flex: 'none', alignSelf: 'flex-start' }}>
                    <ol
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '6px',
                        margin: '0',
                        padding: '0',
                        listStyle: 'none',
                        fontSize: '13px',
                        lineHeight: '20px',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                        <button
                          type="button"
                          onClick={v.closeD}
                          style={{
                            padding: '0',
                            border: 'none',
                            background: 'none',
                            font: 'inherit',
                            color: 'var(--muted-foreground)',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                          className={$cx(undefined, P0)}
                        >
                          {'Offer Hub'}
                        </button>
                      </li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                        <span aria-hidden="true" style={{ display: 'flex' }}>
                          <Ext $c={DS.Icon} name="chevron-right" />
                        </span>
                        <button
                          type="button"
                          onClick={v.closeD}
                          style={{
                            padding: '0',
                            border: 'none',
                            background: 'none',
                            font: 'inherit',
                            color: 'var(--muted-foreground)',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                          className={$cx(undefined, P0)}
                        >
                          {$t(v.backLabel)}
                        </button>
                      </li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                        <span aria-hidden="true" style={{ display: 'flex' }}>
                          <Ext $c={DS.Icon} name="chevron-right" />
                        </span>
                        <span
                          aria-current="page"
                          title={v.d?.name}
                          style={{
                            fontWeight: '500',
                            color: 'var(--foreground)',
                            whiteSpace: 'nowrap',
                            maxWidth: '320px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {$t(v.d?.name)}
                        </span>
                      </li>
                    </ol>
                  </nav>{' '}
                  <section
                    aria-label="Offer"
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
                    {' '}
                    <div
                      style={{
                        position: 'relative',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        gap: '20px 32px',
                        padding: '28px 36px',
                      }}
                    >
                      {' '}
                      <div
                        style={{
                          flex: '1 1 360px',
                          minWidth: '0',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                        }}
                      >
                        {' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                          <h1
                            style={{
                              margin: '0',
                              fontSize: '34px',
                              lineHeight: '42px',
                              fontWeight: '600',
                              letterSpacing: '-0.03em',
                              color: '#fff',
                            }}
                          >
                            {$t(v.d?.name)}
                          </h1>
                          <span
                            style={$css(
                              `display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;background:var(--status-${v.d?.tone ?? ''}-bg);color:var(--status-${v.d?.tone ?? ''}-fg);border:1px solid var(--status-${v.d?.tone ?? ''}-border)`,
                            )}
                          >
                            <span
                              style={$css(
                                `width:6px;height:6px;border-radius:999px;background:var(--status-${v.d?.tone ?? ''}-dot)`,
                              )}
                            />
                            {$t(v.d?.status)}
                          </span>
                        </div>{' '}
                        <span
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: '#fff',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          <>
                            {$t(v.d?.id)}
                            {' · '}
                            {$t(v.d?.code)}
                          </>
                        </span>{' '}
                        <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '500', color: '#fff' }}>
                          <>
                            {'Owner '}
                            {$t(v.d?.owner)}
                            {' · '}
                            {$t(v.d?.merchant)}
                            {' · '}
                            {$t(v.d?.cat)}
                            {' / '}
                            {$t(v.d?.sub)}
                          </>
                        </span>{' '}
                      </div>{' '}
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        {v.d?.canClone ? (
                          <>
                            <button
                              type="button"
                              onClick={v.cloneD}
                              style={{
                                flex: 'none',
                                whiteSpace: 'nowrap',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                height: '40px',
                                padding: '0 18px',
                                borderRadius: '999px',
                                border: '1px solid rgba(255,255,255,.6)',
                                background: 'transparent',
                                color: '#fff',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              <Ext $c={DS.Icon} name="copy" />
                              {'Clone offer'}
                            </button>
                          </>
                        ) : null}
                        {v.d?.canEdit ? (
                          <>
                            <button
                              type="button"
                              onClick={v.editD}
                              style={{
                                flex: 'none',
                                whiteSpace: 'nowrap',
                                height: '40px',
                                padding: '0 18px',
                                borderRadius: '999px',
                                border: '1px solid rgba(255,255,255,.6)',
                                background: 'transparent',
                                color: '#fff',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              {'New version'}
                            </button>
                          </>
                        ) : null}
                        {v.d?.canEditO ? (
                          <>
                            <button
                              type="button"
                              onClick={v.editO}
                              style={{
                                flex: 'none',
                                whiteSpace: 'nowrap',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                height: '40px',
                                padding: '0 18px',
                                borderRadius: '999px',
                                border: 'none',
                                background: '#fff',
                                color: 'var(--primary)',
                                font: 'inherit',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              <Ext $c={DS.Icon} name="pencil" />
                              {'Edit offer'}
                            </button>
                          </>
                        ) : null}
                      </div>{' '}
                    </div>{' '}
                  </section>{' '}
                  <div
                    style={{
                      flex: 'none',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,160px),1fr))',
                      borderRadius: '24px',
                      background: 'var(--glass-bg, var(--card))',
                      WebkitBackdropFilter: 'var(--glass-blur)',
                      backdropFilter: 'var(--glass-blur)',
                      border: '1px solid var(--glass-border, var(--border))',
                      boxShadow: 'var(--glass-shadow)',
                      overflow: 'hidden',
                    }}
                  >
                    {$for(v, v.d?.facts, 'f', (v) => (
                      <>
                        <div
                          style={{
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                            padding: '16px 20px',
                            borderRight: '1px solid var(--border)',
                            borderBottom: '1px solid var(--border)',
                            margin: '0 -1px -1px 0',
                          }}
                        >
                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{$t(v.f?.k)}</span>
                          <span style={{ fontSize: '16px', fontWeight: '600' }}>{$t(v.f?.v)}</span>
                        </div>
                      </>
                    ))}
                  </div>{' '}
                  <div
                    data-variant="line"
                    data-slot="tabs-list"
                    role="tablist"
                    data-ub-tabs=""
                    aria-label="Offer detail"
                    style={{
                      alignSelf: 'stretch',
                      width: '100%',
                      flex: 'none',
                      display: 'flex',
                      gap: '4px',
                      padding: '0',
                      borderBottom: '1px solid var(--border)',
                      overflowX: 'auto',
                      overflowY: 'hidden',
                      scrollbarWidth: 'none',
                      maxWidth: '100%',
                      boxSizing: 'border-box',
                      justifyContent: 'flex-start',
                      alignItems: 'stretch',
                      height: 'auto',
                      borderRadius: '0',
                    }}
                  >
                    {$for(v, v.dTabs, 't', (v) => (
                      <>
                        <button
                          data-state={v.t?.st}
                          data-slot="tabs-trigger"
                          type="button"
                          role="tab"
                          aria-selected={v.t?.sel}
                          onClick={v.t?.go}
                          style={$css(
                            `flex:none;height:44px;padding:0 14px;border:none;white-space:nowrap;border-bottom:2px solid ${v.t?.bd ?? ''};background:transparent;cursor:pointer;font-size:15px;font-weight:${v.t?.fw ?? ''};color:${v.t?.fg ?? ''}`,
                          )}
                        >
                          {$t(v.t?.label)}
                        </button>
                      </>
                    ))}
                  </div>{' '}
                  <div
                    style={$css(
                      `display:flex;flex-direction:column;gap:16px;padding:${v.dt?.pPad ?? ''};border-radius:28px;background:${v.dt?.pBg ?? ''};-webkit-backdrop-filter:${v.dt?.pBlur ?? ''};backdrop-filter:${v.dt?.pBlur ?? ''};border:${v.dt?.pBd ?? ''};box-shadow:${v.dt?.pSh ?? ''}`,
                    )}
                  >
                    {' '}
                    {v.dt?.ov ? (
                      <>
                        {' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '8px',
                              padding: '14px 16px 0',
                            }}
                          >
                            <span
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '16px',
                                lineHeight: '22px',
                                fontWeight: '600',
                              }}
                            >
                              {'Performance'}
                              <span
                                data-info-tip={v.d?.perfTip}
                                tabindex="0"
                                role="img"
                                aria-label="About performance"
                                style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                              >
                                <Ext $c={DS.Icon} name="info" />
                              </span>
                            </span>
                            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                              {$t(v.d?.perfScope)}
                            </span>
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                            {' '}
                            <div
                              style={{
                                flex: '1.6 1 360px',
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                padding: '18px 20px',
                              }}
                            >
                              {' '}
                              <div
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'flex-end',
                                  justifyContent: 'space-between',
                                  gap: '8px 16px',
                                }}
                              >
                                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {'Total redemptions to date'}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: '28px',
                                      lineHeight: '34px',
                                      fontWeight: '600',
                                      letterSpacing: '-0.02em',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.d?.totalRed)}
                                  </span>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.d?.totalSub)}
                                  </span>
                                </span>
                                <span
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-end',
                                    gap: '2px',
                                    textAlign: 'right',
                                  }}
                                >
                                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{'Redemptions per day'}</span>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.d?.chartSub)}
                                  </span>
                                </span>
                              </div>{' '}
                              {v.d?.hasChart ? (
                                <>
                                  <div
                                    role="img"
                                    aria-label={v.d?.chartAria}
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(14,minmax(0,1fr))',
                                      gap: '6px',
                                      marginTop: '14px',
                                    }}
                                  >
                                    {$for(v, v.d?.bars, 'b', (v) => (
                                      <>
                                        <div
                                          style={{
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '6px',
                                          }}
                                        >
                                          <div
                                            style={{
                                              width: '100%',
                                              height: '160px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              justifyContent: 'flex-end',
                                              alignItems: 'center',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={$css(
                                                `font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;color:${v.b?.vfg ?? ''}`,
                                              )}
                                            >
                                              {$t(v.b?.v)}
                                            </span>
                                            <span
                                              style={$css(
                                                `display:block;width:100%;max-width:28px;height:${v.b?.h ?? ''};border-radius:8px;background:${v.b?.bg ?? ''}`,
                                              )}
                                            />
                                          </div>
                                          <span
                                            style={{
                                              fontSize: '11px',
                                              color: 'var(--muted-foreground)',
                                              fontVariantNumeric: 'tabular-nums',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {$t(v.b?.m)}
                                          </span>
                                        </div>
                                      </>
                                    ))}
                                  </div>
                                </>
                              ) : null}{' '}
                              {v.d?.noChart ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      height: '170px',
                                      marginTop: '14px',
                                      border: '1px dashed var(--border)',
                                      borderRadius: '12px',
                                      fontSize: '14px',
                                      color: 'var(--muted-foreground)',
                                      textAlign: 'center',
                                      padding: '0 16px',
                                    }}
                                  >
                                    {'No redemptions yet — the chart starts with the first one.'}
                                  </div>
                                </>
                              ) : null}{' '}
                            </div>{' '}
                            <div
                              style={{
                                flex: '1 1 220px',
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                padding: '18px 20px',
                                borderLeft: '1px solid var(--border)',
                              }}
                            >
                              {' '}
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Reach'}</span>{' '}
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {'Where this offer is used now'}
                              </span>{' '}
                              <div
                                style={{
                                  flex: '1',
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1fr)',
                                  alignItems: 'start',
                                  alignContent: 'center',
                                  margin: '16px 0 0',
                                }}
                              >
                                {$for(v, v.d?.mStats, 'm', (v) => (
                                  <>
                                    <div
                                      style={$css(
                                        `min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;text-align:center;border-left:${v.m?.bl ?? ''}`,
                                      )}
                                    >
                                      <span
                                        style={{
                                          width: '40px',
                                          height: '40px',
                                          borderRadius: '12px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                          color: 'var(--primary)',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name={v.m?.icon} />
                                      </span>
                                      <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                        {$t(v.m?.k)}
                                      </span>
                                      <span
                                        style={$css(
                                          `font-size:22px;line-height:28px;font-weight:600;font-variant-numeric:tabular-nums;color:${v.m?.fg ?? ''}`,
                                        )}
                                      >
                                        {$t(v.m?.v)}
                                      </span>
                                      {v.m?.hasS ? (
                                        <>
                                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                            {$t(v.m?.s)}
                                          </span>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ))}
                              </div>{' '}
                            </div>{' '}
                          </div>{' '}
                          <div
                            style={{
                              padding: '12px 16px',
                              borderTop: '1px solid var(--border)',
                              background: 'var(--muted)',
                              fontSize: '13px',
                              lineHeight: '20px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {
                              'Redemptions roll up across all campaigns, but costs are reported separately for each client budget.'
                            }
                          </div>
                        </div>{' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))',
                            gap: '16px',
                          }}
                        >
                          <div
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{ display: 'flex', flexDirection: 'column', gap: '2px', padding: '14px 16px 0' }}
                            >
                              <span
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  fontSize: '16px',
                                  lineHeight: '22px',
                                  fontWeight: '600',
                                }}
                              >
                                {'Monthly trend'}
                                <span
                                  data-info-tip="Redemptions and value given to customers per month. Value is what the benefit was worth at the time of redemption."
                                  tabindex="0"
                                  role="img"
                                  aria-label="About monthly trend"
                                  style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                                >
                                  <Ext $c={DS.Icon} name="info" />
                                </span>
                              </span>
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {$t(v.d?.pf?.trendSub)}
                              </span>
                            </div>
                            {v.d?.pf?.has ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px' }}>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      gap: '16px',
                                      fontSize: '12px',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                      <span
                                        style={{
                                          width: '10px',
                                          height: '10px',
                                          borderRadius: '3px',
                                          background: 'var(--primary)',
                                        }}
                                      />
                                      {'Redemptions'}
                                    </span>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                      <span
                                        style={{
                                          width: '14px',
                                          height: '2px',
                                          borderRadius: '2px',
                                          background: 'var(--foreground)',
                                        }}
                                      />
                                      {'Value given (₫)'}
                                    </span>
                                  </div>
                                  <div
                                    role="img"
                                    aria-label={v.d?.pf?.trendAria}
                                    style={{ position: 'relative', height: '180px' }}
                                  >
                                    <div
                                      style={{
                                        position: 'absolute',
                                        inset: '0',
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(6,minmax(0,1fr))',
                                        gap: '12px',
                                        alignItems: 'end',
                                      }}
                                    >
                                      {$for(v, v.d?.pf?.months, 'm', (v) => (
                                        <>
                                          <div
                                            style={{
                                              minWidth: '0',
                                              height: '100%',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              justifyContent: 'flex-end',
                                              alignItems: 'center',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={$css(
                                                `font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;color:${v.m?.fg ?? ''}`,
                                              )}
                                            >
                                              {$t(v.m?.v)}
                                            </span>
                                            <span
                                              style={$css(
                                                `display:block;width:100%;max-width:36px;height:${v.m?.h ?? ''};border-radius:8px 8px 4px 4px;background:${v.m?.bg ?? ''}`,
                                              )}
                                            />
                                          </div>
                                        </>
                                      ))}
                                    </div>
                                    <svg
                                      viewBox="0 0 600 160"
                                      preserveAspectRatio="none"
                                      aria-hidden="true"
                                      style={{
                                        position: 'absolute',
                                        left: '0',
                                        right: '0',
                                        top: '4px',
                                        width: '100%',
                                        height: '150px',
                                        overflow: 'visible',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <polyline
                                        points={v.d?.pf?.line}
                                        fill="none"
                                        stroke="var(--foreground)"
                                        stroke-width="2"
                                        vector-effect="non-scaling-stroke"
                                        stroke-linejoin="round"
                                        stroke-linecap="round"
                                      />
                                    </svg>
                                  </div>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(6,minmax(0,1fr))',
                                      gap: '12px',
                                    }}
                                  >
                                    {$for(v, v.d?.pf?.months, 'm', (v) => (
                                      <>
                                        <span
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '1px',
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          <span>{$t(v.m?.l)}</span>
                                          <span style={{ fontSize: '11px', fontVariantNumeric: 'tabular-nums' }}>
                                            {$t(v.m?.val)}
                                          </span>
                                        </span>
                                      </>
                                    ))}
                                  </div>
                                </div>
                              </>
                            ) : null}
                            {v.d?.pf?.none ? (
                              <>
                                <div
                                  style={{
                                    margin: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    height: '170px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '12px',
                                    fontSize: '14px',
                                    color: 'var(--muted-foreground)',
                                    textAlign: 'center',
                                    padding: '0 16px',
                                  }}
                                >
                                  {'No redemptions yet — the trend starts with the first one.'}
                                </div>
                              </>
                            ) : null}
                          </div>
                          <div
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{ display: 'flex', flexDirection: 'column', gap: '2px', padding: '14px 16px 0' }}
                            >
                              <span
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  fontSize: '16px',
                                  lineHeight: '22px',
                                  fontWeight: '600',
                                }}
                              >
                                {'Claim outcomes'}
                                <span
                                  data-info-tip="Every claim checked against this offer: redeemed, or rejected because the card was not eligible or the usage limit was reached."
                                  tabindex="0"
                                  role="img"
                                  aria-label="About claim outcomes"
                                  style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                                >
                                  <Ext $c={DS.Icon} name="info" />
                                </span>
                              </span>
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {$t(v.d?.pf?.outSub)}
                              </span>
                            </div>
                            {v.d?.pf?.has ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px' }}>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Success rate'}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '28px',
                                        lineHeight: '34px',
                                        fontWeight: '600',
                                        letterSpacing: '-0.02em',
                                        fontVariantNumeric: 'tabular-nums',
                                      }}
                                    >
                                      {$t(v.d?.pf?.rate)}
                                    </span>
                                  </div>
                                  <div
                                    role="img"
                                    aria-label={v.d?.pf?.outAria}
                                    style={{
                                      display: 'flex',
                                      height: '14px',
                                      borderRadius: '999px',
                                      overflow: 'hidden',
                                      gap: '2px',
                                      background: 'var(--muted)',
                                    }}
                                  >
                                    {$for(v, v.d?.pf?.out, 'o', (v) => (
                                      <>
                                        <span
                                          style={$css(
                                            `display:block;height:100%;width:${v.o?.w ?? ''};background:${v.o?.c ?? ''}`,
                                          )}
                                        />
                                      </>
                                    ))}
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    {$for(v, v.d?.pf?.out, 'o', (v) => (
                                      <>
                                        <div
                                          style={$css(
                                            `display:flex;align-items:center;gap:10px;padding:10px 0;border-top:${v.o?.bt ?? ''};font-size:14px`,
                                          )}
                                        >
                                          <span
                                            style={$css(
                                              `flex:none;width:10px;height:10px;border-radius:3px;background:${v.o?.c ?? ''}`,
                                            )}
                                          />
                                          <span style={{ flex: '1', minWidth: '0' }}>{$t(v.o?.k)}</span>
                                          <span style={{ fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>
                                            {$t(v.o?.v)}
                                          </span>
                                          <span
                                            style={{
                                              width: '52px',
                                              textAlign: 'right',
                                              fontSize: '13px',
                                              color: 'var(--muted-foreground)',
                                              fontVariantNumeric: 'tabular-nums',
                                            }}
                                          >
                                            {$t(v.o?.p)}
                                          </span>
                                        </div>
                                      </>
                                    ))}
                                  </div>
                                  {v.d?.pf?.hasCamp ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          paddingTop: '12px',
                                          borderTop: '1px solid var(--border)',
                                        }}
                                      >
                                        <span style={{ fontSize: '14px', fontWeight: '600' }}>
                                          {'Redemptions by campaign'}
                                        </span>
                                        {$for(v, v.d?.pf?.camps, 'c', (v) => (
                                          <>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                              <span
                                                style={{
                                                  display: 'flex',
                                                  justifyContent: 'space-between',
                                                  gap: '8px',
                                                  fontSize: '13px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    minWidth: '0',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {$t(v.c?.n)}
                                                </span>
                                                <span
                                                  style={{
                                                    flex: 'none',
                                                    fontWeight: '600',
                                                    fontVariantNumeric: 'tabular-nums',
                                                  }}
                                                >
                                                  <>{$t(v.c?.v)} </>
                                                  <span style={{ fontWeight: '400', color: 'var(--muted-foreground)' }}>
                                                    <>
                                                      {'· '}
                                                      {$t(v.c?.p)}
                                                    </>
                                                  </span>
                                                </span>
                                              </span>
                                              <span
                                                aria-hidden="true"
                                                style={{
                                                  height: '8px',
                                                  borderRadius: '999px',
                                                  background: 'var(--muted)',
                                                  overflow: 'hidden',
                                                }}
                                              >
                                                <span
                                                  style={$css(
                                                    `display:block;height:100%;width:${v.c?.w ?? ''};border-radius:999px;background:var(--primary)`,
                                                  )}
                                                />
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {v.d?.pf?.none ? (
                              <>
                                <div
                                  style={{
                                    margin: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    height: '170px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '12px',
                                    fontSize: '14px',
                                    color: 'var(--muted-foreground)',
                                    textAlign: 'center',
                                    padding: '0 16px',
                                  }}
                                >
                                  {'No claims yet. Outcomes appear after the first customer claims this offer.'}
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.dt?.ver ? (
                      <>
                        {' '}
                        <div
                          style={{
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            borderRadius: '16px',
                            background: 'var(--card)',
                            border: '1px solid var(--border)',
                            overflow: 'hidden',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                            <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                              {'Activity'}
                            </span>
                            <span
                              data-info-tip="What happened with this offer in practice: which campaign used it, which budget paid for each redemption and who triggered it. Configuration changes are in Audit log."
                              tabindex="0"
                              role="img"
                              aria-label="About activity"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                            >
                              <Ext $c={DS.Icon} name="info" />
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '10px 12px',
                              padding: '16px 24px',
                            }}
                          >
                            <span
                              style={{
                                order: '2',
                                position: 'relative',
                                display: 'flex',
                                flex: '0 1 200px',
                                minWidth: '160px',
                              }}
                            >
                              <select
                                data-slot="native-select"
                                aria-label="Filter"
                                value={$val(v.tb_dact?.f)}
                                onChange={v.tb_dact?.setF}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 36px 0 16px',
                                  boxSizing: 'border-box',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  border: '1px solid var(--input, var(--border))',
                                  backgroundColor: 'var(--background)',
                                  color: 'var(--foreground)',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.tb_dact?.opts, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                  </>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '14px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </span>
                            <span
                              style={{ position: 'relative', display: 'flex', flex: '1 1 240px', minWidth: '200px' }}
                            >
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
                                <Ext $c={DS.Icon} name="search" />
                              </span>
                              <input
                                data-slot="input"
                                type="search"
                                value={$val(v.tb_dact?.q)}
                                onChange={v.tb_dact?.setQ}
                                placeholder="Customer, campaign, budget or detail"
                                aria-label="Search"
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px 0 42px',
                                  boxSizing: 'border-box',
                                  background: 'var(--background)',
                                  color: 'var(--foreground)',
                                  border: '1px solid var(--input, var(--border))',
                                  fontSize: '14px',
                                }}
                              />
                            </span>
                          </div>
                          <div
                            data-tbl-box=""
                            style={{
                              margin: '0 24px 24px',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                              background: 'var(--background)',
                            }}
                          >
                            <div data-slot="table-container" style={{ overflowX: 'auto' }}>
                              <table
                                data-slot="table"
                                style={{
                                  width: '100%',
                                  minWidth: '980px',
                                  borderCollapse: 'collapse',
                                  fontSize: '14px',
                                }}
                              >
                                <thead data-slot="table-header">
                                  <tr
                                    data-slot="table-row"
                                    style={{ textAlign: 'left', color: 'var(--muted-foreground)', fontSize: '12px' }}
                                  >
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '10px 12px 10px 24px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'When'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Event'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'By'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Campaign'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Budget'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '10px 24px 10px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Detail'}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.d?.acts, 'a', (v) => (
                                    <>
                                      <tr data-slot="table-row" className={$cx(undefined, P1)}>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 12px 12px 24px',
                                            borderTop: '1px solid var(--border)',
                                            color: 'var(--muted-foreground)',
                                            fontVariantNumeric: 'tabular-nums',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.at)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '8px',
                                              fontWeight: '500',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            <span
                                              style={$css(
                                                `width:8px;height:8px;border-radius:999px;background:var(--status-${v.a?.tone ?? ''}-dot)`,
                                              )}
                                            />
                                            {$t(v.a?.ev)}
                                          </span>
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            fontSize: '13px',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.who)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.a?.camp)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span>{$t(v.a?.bud)}</span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '12px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.a?.budId)}
                                            </span>
                                          </span>
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 24px 12px 12px',
                                            borderTop: '1px solid var(--border)',
                                            color: 'var(--muted-foreground)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.a?.det)}
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            {v.tb_dact?.pg?.show ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 24px',
                                    borderTop: '1px solid var(--border)',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.tb_dact?.pg?.range)}
                                  </span>
                                  <nav
                                    role="navigation"
                                    aria-label="Pagination"
                                    data-slot="pagination"
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'flex-end',
                                      width: 'auto',
                                      margin: '0 0 0 auto',
                                    }}
                                  >
                                    <ul
                                      data-slot="pagination-content"
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: '4px',
                                        margin: '0',
                                        padding: '0',
                                        listStyle: 'none',
                                      }}
                                    >
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          data-variant="ghost"
                                          onClick={v.tb_dact?.pg?.prev}
                                          disabled={v.tb_dact?.pg?.prevDis}
                                          aria-label="Go to previous page"
                                          style={$css(
                                            `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_dact?.pg?.prevOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <Ext $c={DS.Icon} name="chevron-left" />
                                          <span>{'Previous'}</span>
                                        </button>
                                      </li>
                                      {$for(v, v.tb_dact?.pg?.items, 'it', (v) => (
                                        <>
                                          <li data-slot="pagination-item">
                                            {v.it?.isNum ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="pagination-link"
                                                  aria-current={v.it?.cur}
                                                  onClick={v.it?.go}
                                                  style={$css(
                                                    `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                                  )}
                                                  className={$cx(undefined, P2)}
                                                >
                                                  {$t(v.it?.n)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.it?.isEll ? (
                                              <>
                                                <span
                                                  data-slot="pagination-ellipsis"
                                                  aria-hidden="true"
                                                  style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {'…'}
                                                </span>
                                              </>
                                            ) : null}
                                          </li>
                                        </>
                                      ))}
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          onClick={v.tb_dact?.pg?.next}
                                          disabled={v.tb_dact?.pg?.nextDis}
                                          aria-label="Go to next page"
                                          style={$css(
                                            `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_dact?.pg?.nextOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <span>{'Next'}</span>
                                          <Ext $c={DS.Icon} name="chevron-right" />
                                        </button>
                                      </li>
                                    </ul>
                                  </nav>
                                </div>
                              </>
                            ) : null}
                          </div>
                          {v.tb_dact?.empty ? (
                            <>
                              <div
                                style={{
                                  padding: '28px 24px',
                                  textAlign: 'center',
                                  fontSize: '14px',
                                  color: 'var(--muted-foreground)',
                                  borderTop: '1px solid var(--border)',
                                }}
                              >
                                {'Nothing matches this search or filter.'}
                              </div>
                            </>
                          ) : null}
                          {v.d?.noActs ? (
                            <>
                              <div
                                style={{
                                  padding: '28px 24px',
                                  textAlign: 'center',
                                  fontSize: '14px',
                                  color: 'var(--muted-foreground)',
                                  borderTop: '1px solid var(--border)',
                                }}
                              >
                                {'No activity yet. Add this offer to a campaign to start tracking redemptions.'}
                              </div>
                            </>
                          ) : null}
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.dt?.info ? (
                      <>
                        {' '}
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            gap: '20px',
                            minWidth: '0',
                          }}
                        >
                          {' '}
                          <div
                            style={{
                              flex: '1 1 520px',
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px',
                            }}
                          >
                            {$for(v, v.d?.iCards, 'c', (v) => (
                              <>
                                <section
                                  aria-label={v.c?.t}
                                  style={{
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px',
                                    padding: '20px 24px',
                                    borderRadius: '20px',
                                    background: 'var(--glass-bg, var(--card))',
                                    WebkitBackdropFilter: 'var(--glass-blur)',
                                    backdropFilter: 'var(--glass-blur)',
                                    border: '1px solid var(--glass-border, var(--border))',
                                    boxShadow: 'var(--glass-shadow)',
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        width: '32px',
                                        height: '32px',
                                        flex: 'none',
                                        borderRadius: '10px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                        color: 'var(--primary)',
                                      }}
                                    >
                                      <Ext $c={DS.Icon} name={v.c?.icon} />
                                    </span>
                                    <span
                                      style={{
                                        flex: '1',
                                        minWidth: '0',
                                        fontSize: '16px',
                                        lineHeight: '24px',
                                        fontWeight: '600',
                                      }}
                                    >
                                      {$t(v.c?.t)}
                                    </span>
                                  </div>
                                  <dl
                                    style={{
                                      margin: '0',
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,200px),1fr))',
                                      gap: '16px 24px',
                                    }}
                                  >
                                    {$for(v, v.c?.rows, 'r', (v) => (
                                      <>
                                        <div
                                          style={{
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '4px',
                                          }}
                                        >
                                          <dt
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {$t(v.r?.k)}
                                          </dt>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;font-family:${v.r?.ff ?? ''}`,
                                            )}
                                          >
                                            {$t(v.r?.v)}
                                          </dd>
                                        </div>
                                      </>
                                    ))}
                                  </dl>
                                </section>
                              </>
                            ))}
                            <section
                              aria-label="Content"
                              style={{
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                padding: '20px 24px',
                                borderRadius: '20px',
                                background: 'var(--glass-bg, var(--card))',
                                WebkitBackdropFilter: 'var(--glass-blur)',
                                backdropFilter: 'var(--glass-blur)',
                                border: '1px solid var(--glass-border, var(--border))',
                                boxShadow: 'var(--glass-shadow)',
                              }}
                            >
                              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    flex: 'none',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                    color: 'var(--primary)',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="file-text" />
                                </span>
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    fontSize: '16px',
                                    lineHeight: '24px',
                                    fontWeight: '600',
                                  }}
                                >
                                  {'Content'}
                                </span>
                                <div
                                  data-variant="default"
                                  data-slot="tabs-list"
                                  role="tablist"
                                  aria-label="Language"
                                  style={{
                                    display: 'inline-flex',
                                    gap: '2px',
                                    padding: '3px',
                                    borderRadius: '999px',
                                    background: 'var(--muted)',
                                  }}
                                >
                                  {$for(v, v.d?.cLangs, 't', (v) => (
                                    <>
                                      <button
                                        data-state={v.t?.st}
                                        data-slot="tabs-trigger"
                                        type="button"
                                        role="tab"
                                        aria-selected={v.t?.sel}
                                        onClick={v.t?.go}
                                        data-i18n="off"
                                        style={$css(
                                          `height:28px;padding:0 12px;border:none;border-radius:999px;background:${v.t?.bg ?? ''};color:var(--foreground);font:inherit;font-size:13px;font-weight:500;white-space:nowrap;cursor:pointer;box-shadow:${v.t?.sh ?? ''}`,
                                        )}
                                      >
                                        {$t(v.t?.l)}
                                      </button>
                                    </>
                                  ))}
                                </div>
                              </div>
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {$t(v.d?.cNote)}
                              </span>
                              <dl
                                style={{
                                  margin: '0',
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,200px),1fr))',
                                  gap: '16px 24px',
                                }}
                              >
                                {$for(v, v.d?.cRows, 'r', (v) => (
                                  <>
                                    <div
                                      style={$css(
                                        `min-width:0;display:flex;flex-direction:column;gap:4px;grid-column:${v.r?.span ?? ''}`,
                                      )}
                                    >
                                      <dt
                                        style={{
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.r?.k)}
                                      </dt>
                                      {v.r?.isTxt ? (
                                        <>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;color:${v.r?.fg ?? ''};font-family:${v.r?.ff ?? ''}`,
                                            )}
                                          >
                                            {$t(v.r?.v)}
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isLong ? (
                                        <>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;overflow-wrap:anywhere;text-wrap:pretty;color:${v.r?.fg ?? ''}`,
                                            )}
                                          >
                                            {$t(v.r?.v)}
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isList ? (
                                        <>
                                          <dd style={{ margin: '0' }}>
                                            <ul
                                              style={{
                                                margin: '0',
                                                paddingLeft: '18px',
                                                listStyle: 'disc',
                                                listStylePosition: 'outside',
                                                display: 'block',
                                              }}
                                            >
                                              {$for(v, v.r?.items, 'li', (v) => (
                                                <>
                                                  <li
                                                    style={{
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      margin: '0 0 4px',
                                                      display: 'list-item',
                                                    }}
                                                  >
                                                    {$t(v.li?.t)}
                                                  </li>
                                                </>
                                              ))}
                                            </ul>
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isFaq ? (
                                        <>
                                          <dd
                                            style={{
                                              margin: '0',
                                              border: '1px solid var(--border)',
                                              borderRadius: '12px',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {$for(v, v.r?.faq, 'q', (v) => (
                                              <>
                                                <details style={$css(`border-top:${v.q?.bt ?? ''};padding:10px 14px`)}>
                                                  <summary
                                                    style={{
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      fontWeight: '500',
                                                      cursor: 'pointer',
                                                    }}
                                                  >
                                                    {$t(v.q?.q)}
                                                  </summary>
                                                  <p
                                                    style={{
                                                      margin: '6px 0 0',
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.q?.a)}
                                                  </p>
                                                </details>
                                              </>
                                            ))}
                                          </dd>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ))}
                              </dl>
                            </section>
                            <section
                              aria-label="Banner"
                              style={{
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                padding: '20px 24px',
                                borderRadius: '20px',
                                background: 'var(--glass-bg, var(--card))',
                                WebkitBackdropFilter: 'var(--glass-blur)',
                                backdropFilter: 'var(--glass-blur)',
                                border: '1px solid var(--glass-border, var(--border))',
                                boxShadow: 'var(--glass-shadow)',
                              }}
                            >
                              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    flex: 'none',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                    color: 'var(--primary)',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="image" />
                                </span>
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    fontSize: '16px',
                                    lineHeight: '24px',
                                    fontWeight: '600',
                                  }}
                                >
                                  {'Banner'}
                                </span>
                                <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.d?.banCount)}
                                </span>
                              </div>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,180px),1fr))',
                                  gap: '12px',
                                }}
                              >
                                {$for(v, v.d?.banners, 'b', (v) => (
                                  <>
                                    <figure
                                      style={{
                                        margin: '0',
                                        minWidth: '0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                      }}
                                    >
                                      <div
                                        style={$css(
                                          `position:relative;aspect-ratio:3 / 2;border-radius:14px;overflow:hidden;background:${v.b?.bg ?? ''};display:flex;align-items:center;justify-content:center;color:#fff`,
                                        )}
                                      >
                                        {v.b?.isImg ? (
                                          <>
                                            <span aria-hidden="true" style={{ display: 'flex', opacity: '.9' }}>
                                              <Ext $c={DS.Icon} name={v.b?.icon} />
                                            </span>
                                          </>
                                        ) : null}
                                        {v.b?.isVid ? (
                                          <>
                                            <span
                                              aria-hidden="true"
                                              style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '999px',
                                                background: 'rgba(0,0,0,.35)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                              }}
                                            >
                                              <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                aria-hidden="true"
                                                style={{ marginLeft: '2px' }}
                                              >
                                                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                                              </svg>
                                            </span>
                                          </>
                                        ) : null}
                                        <span
                                          style={{
                                            position: 'absolute',
                                            left: '8px',
                                            top: '8px',
                                            height: '22px',
                                            padding: '0 8px',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            borderRadius: '999px',
                                            background: 'rgba(255,255,255,.92)',
                                            color: '#2a1650',
                                            fontSize: '11px',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {$t(v.b?.tag)}
                                        </span>
                                      </div>
                                      <figcaption style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                                        <span
                                          style={{
                                            fontSize: '13px',
                                            fontWeight: '500',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.b?.n)}
                                        </span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.b?.meta)}
                                        </span>
                                      </figcaption>
                                    </figure>
                                  </>
                                ))}
                              </div>
                            </section>
                            <section
                              aria-label="SEO and display"
                              style={{
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                padding: '20px 24px',
                                borderRadius: '20px',
                                background: 'var(--glass-bg, var(--card))',
                                WebkitBackdropFilter: 'var(--glass-blur)',
                                backdropFilter: 'var(--glass-blur)',
                                border: '1px solid var(--glass-border, var(--border))',
                                boxShadow: 'var(--glass-shadow)',
                              }}
                            >
                              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    flex: 'none',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                    color: 'var(--primary)',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="search" />
                                </span>
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    fontSize: '16px',
                                    lineHeight: '24px',
                                    fontWeight: '600',
                                  }}
                                >
                                  {'SEO & display'}
                                </span>
                              </div>
                              <dl
                                style={{
                                  margin: '0',
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,200px),1fr))',
                                  gap: '16px 24px',
                                }}
                              >
                                {$for(v, v.d?.seoRows, 'r', (v) => (
                                  <>
                                    <div
                                      style={$css(
                                        `min-width:0;display:flex;flex-direction:column;gap:4px;grid-column:${v.r?.span ?? ''}`,
                                      )}
                                    >
                                      <dt
                                        style={{
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.r?.k)}
                                      </dt>
                                      {v.r?.isTxt ? (
                                        <>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;color:${v.r?.fg ?? ''};font-family:${v.r?.ff ?? ''}`,
                                            )}
                                          >
                                            {$t(v.r?.v)}
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isLong ? (
                                        <>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;overflow-wrap:anywhere;text-wrap:pretty;color:${v.r?.fg ?? ''}`,
                                            )}
                                          >
                                            {$t(v.r?.v)}
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isList ? (
                                        <>
                                          <dd style={{ margin: '0' }}>
                                            <ul
                                              style={{
                                                margin: '0',
                                                paddingLeft: '18px',
                                                listStyle: 'disc',
                                                listStylePosition: 'outside',
                                                display: 'block',
                                              }}
                                            >
                                              {$for(v, v.r?.items, 'li', (v) => (
                                                <>
                                                  <li
                                                    style={{
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      margin: '0 0 4px',
                                                      display: 'list-item',
                                                    }}
                                                  >
                                                    {$t(v.li?.t)}
                                                  </li>
                                                </>
                                              ))}
                                            </ul>
                                          </dd>
                                        </>
                                      ) : null}
                                      {v.r?.isFaq ? (
                                        <>
                                          <dd
                                            style={{
                                              margin: '0',
                                              border: '1px solid var(--border)',
                                              borderRadius: '12px',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {$for(v, v.r?.faq, 'q', (v) => (
                                              <>
                                                <details style={$css(`border-top:${v.q?.bt ?? ''};padding:10px 14px`)}>
                                                  <summary
                                                    style={{
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      fontWeight: '500',
                                                      cursor: 'pointer',
                                                    }}
                                                  >
                                                    {$t(v.q?.q)}
                                                  </summary>
                                                  <p
                                                    style={{
                                                      margin: '6px 0 0',
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.q?.a)}
                                                  </p>
                                                </details>
                                              </>
                                            ))}
                                          </dd>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ))}
                              </dl>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                  gap: '10px',
                                }}
                              >
                                {$for(v, v.d?.disp, 'x', (v) => (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '12px 14px',
                                        borderRadius: '14px',
                                        border: '1px solid var(--border)',
                                      }}
                                    >
                                      <span
                                        aria-hidden="true"
                                        style={$css(
                                          `width:20px;height:20px;flex:none;border-radius:999px;display:flex;align-items:center;justify-content:center;background:${v.x?.bg ?? ''};color:${v.x?.fg ?? ''}`,
                                        )}
                                      >
                                        <Ext $c={DS.Icon} name={v.x?.icon} />
                                      </span>
                                      <span
                                        style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: '0' }}
                                      >
                                        <span style={{ fontSize: '13px', fontWeight: '600' }}>{$t(v.x?.k)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.x?.v)}
                                        </span>
                                      </span>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </section>
                            <section
                              aria-label="Campaigns"
                              style={{
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '16px',
                                padding: '20px 24px',
                                borderRadius: '20px',
                                background: 'var(--glass-bg, var(--card))',
                                WebkitBackdropFilter: 'var(--glass-blur)',
                                backdropFilter: 'var(--glass-blur)',
                                border: '1px solid var(--glass-border, var(--border))',
                                boxShadow: 'var(--glass-shadow)',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    flex: 'none',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                    color: 'var(--primary)',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="flag" />
                                </span>
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    fontSize: '16px',
                                    lineHeight: '24px',
                                    fontWeight: '600',
                                  }}
                                >
                                  {'Campaigns'}
                                </span>
                                <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.d?.campCount)}
                                </span>
                              </div>
                              {v.d?.noCamps ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '2px',
                                      padding: '14px 16px',
                                      border: '1px dashed var(--border)',
                                      borderRadius: '14px',
                                    }}
                                  >
                                    <span style={{ fontSize: '14px', fontWeight: '600' }}>
                                      {'Not used in any campaign yet'}
                                    </span>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Add it to a campaign so customers can see it.'}
                                    </span>
                                  </div>
                                </>
                              ) : null}
                              {v.d?.hasCamps ? (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      border: '1px solid var(--border)',
                                      borderRadius: '14px',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    {$for(v, v.d?.camps, 'x', (v) => (
                                      <>
                                        <div
                                          style={$css(
                                            `display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:6px 16px;padding:12px 16px;border-top:${v.x?.bt ?? ''}`,
                                          )}
                                        >
                                          <span
                                            style={{
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                            }}
                                          >
                                            <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.x?.n)}</span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              <>
                                                {'Uses '}
                                                {$t(v.x?.ver)}
                                                {' · '}
                                                {$t(v.x?.elig)}
                                              </>
                                            </span>
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '13px',
                                              fontVariantNumeric: 'tabular-nums',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            <strong style={{ fontWeight: '600' }}>{$t(v.x?.red)}</strong>{' '}
                                            <span style={{ color: 'var(--muted-foreground)' }}>{'redemptions'}</span>
                                          </span>
                                          <span
                                            style={$css(
                                              `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.x?.tone ?? ''}-bg);color:var(--status-${v.x?.tone ?? ''}-fg)`,
                                            )}
                                          >
                                            <span
                                              style={$css(
                                                `width:6px;height:6px;border-radius:999px;background:var(--status-${v.x?.tone ?? ''}-dot)`,
                                              )}
                                            />
                                            {$t(v.x?.st)}
                                          </span>
                                        </div>
                                      </>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                            </section>
                          </div>{' '}
                          <aside
                            aria-label="Preview"
                            style={{
                              flex: '0 1 400px',
                              minWidth: '320px',
                              position: 'sticky',
                              top: '16px',
                              alignSelf: 'flex-start',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '12px',
                              padding: '16px',
                              borderRadius: '20px',
                              background: 'var(--muted)',
                            }}
                          >
                            {' '}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ flex: '1', fontSize: '15px', fontWeight: '600' }}>{'Preview'}</span>
                              <div
                                role="radiogroup"
                                aria-label="Preview device"
                                style={{
                                  display: 'inline-flex',
                                  gap: '2px',
                                  padding: '3px',
                                  borderRadius: '999px',
                                  background: 'var(--background)',
                                }}
                              >
                                {$for(v, v.d?.pvd?.devs, 'o', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="radio"
                                      aria-checked={v.o?.on}
                                      onClick={v.o?.go}
                                      style={$css(
                                        `height:28px;padding:0 12px;border:none;border-radius:999px;background:${v.o?.pbg ?? ''};color:${v.o?.pfg ?? ''};font:inherit;font-size:12px;font-weight:600;cursor:pointer`,
                                      )}
                                    >
                                      {$t(v.o?.t)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                            <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>
                              <>
                                {'How customers see this offer · '}
                                {$t(v.d?.pvd?.langL)}
                              </>
                            </span>{' '}
                            {v.d?.pvd?.isPhone ? (
                              <>
                                <div
                                  style={{
                                    alignSelf: 'center',
                                    width: '300px',
                                    height: '600px',
                                    boxSizing: 'border-box',
                                    padding: '10px',
                                    borderRadius: '40px',
                                    background: '#111',
                                    boxShadow: '0 10px 30px -12px rgba(0,0,0,.45)',
                                  }}
                                >
                                  <div
                                    style={{
                                      height: '100%',
                                      borderRadius: '30px',
                                      overflow: 'hidden',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      background: 'var(--background)',
                                      color: 'var(--foreground)',
                                    }}
                                  >
                                    {' '}
                                    <div
                                      style={{
                                        flex: 'none',
                                        height: '26px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '0 18px',
                                        fontSize: '10px',
                                        fontWeight: '600',
                                      }}
                                    >
                                      <span>{'9:41'}</span>
                                      <span>{'5G ▮'}</span>
                                    </div>{' '}
                                    {v.d?.pvd?.isZma ? (
                                      <>
                                        <div
                                          style={{
                                            flex: 'none',
                                            height: '40px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '0 10px',
                                            borderBottom: '1px solid var(--border)',
                                          }}
                                        >
                                          <Ext $c={DS.Icon} name="chevron-left" />
                                          <span
                                            style={{
                                              flex: '1',
                                              fontSize: '13px',
                                              fontWeight: '600',
                                              overflow: 'hidden',
                                              whiteSpace: 'nowrap',
                                              textOverflow: 'ellipsis',
                                            }}
                                          >
                                            {'Techcombank Ưu đãi'}
                                          </span>
                                          <span
                                            style={{
                                              height: '24px',
                                              padding: '0 8px',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '8px',
                                              borderRadius: '999px',
                                              border: '1px solid var(--border)',
                                              fontSize: '11px',
                                            }}
                                          >
                                            {'··· '}
                                            <span
                                              style={{ width: '1px', height: '12px', background: 'var(--border)' }}
                                            />
                                            {' ✕'}
                                          </span>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.d?.pvd?.isMob ? (
                                      <>
                                        <div
                                          style={{
                                            flex: 'none',
                                            height: '40px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '0 12px',
                                            background: '#e4002b',
                                            color: '#fff',
                                          }}
                                        >
                                          <Ext $c={DS.Icon} name="chevron-left" />
                                          <span style={{ flex: '1', fontSize: '13px', fontWeight: '600' }}>
                                            {'Offer details'}
                                          </span>
                                          <Ext $c={DS.Icon} name="share" />
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    <div
                                      style={{
                                        flex: '1',
                                        minHeight: '0',
                                        overflowY: 'auto',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px',
                                        padding: '0 0 12px',
                                      }}
                                    >
                                      <div
                                        style={$css(
                                          `position:relative;flex:none;aspect-ratio:3 / 2;border-radius:0;overflow:hidden;background:${v.d?.pvd?.bg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--muted-foreground);border:1px solid var(--border);box-sizing:border-box`,
                                        )}
                                      >
                                        <span aria-hidden="true" style={{ display: 'flex', opacity: '.9' }}>
                                          <Ext $c={DS.Icon} name={v.d?.pvd?.catIcon} />
                                        </span>
                                        {v.d?.pvd?.hasBenefit ? (
                                          <>
                                            <span
                                              style={{
                                                position: 'absolute',
                                                left: '10px',
                                                top: '10px',
                                                height: '22px',
                                                padding: '0 9px',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                borderRadius: '999px',
                                                background: 'rgba(255,255,255,.92)',
                                                color: '#3b1a6b',
                                                fontSize: '11px',
                                                fontWeight: '700',
                                              }}
                                            >
                                              {$t(v.d?.pvd?.benefit)}
                                            </span>
                                          </>
                                        ) : null}
                                        <span
                                          style={{
                                            position: 'absolute',
                                            right: '10px',
                                            bottom: '8px',
                                            fontSize: '10px',
                                            opacity: '.85',
                                          }}
                                        >
                                          {$t(v.d?.pvd?.bannerName)}
                                        </span>
                                      </div>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '6px',
                                          padding: '0 14px',
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontSize: '11px',
                                            fontWeight: '600',
                                            letterSpacing: '.04em',
                                            textTransform: 'uppercase',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.d?.pvd?.merchant)}
                                        </span>
                                        <span
                                          style={$css(
                                            `font-size:17px;line-height:1.3;font-weight:700;color:${v.d?.pvd?.tFg ?? ''};overflow-wrap:anywhere`,
                                          )}
                                        >
                                          {$t(v.d?.pvd?.title)}
                                        </span>
                                        <span
                                          style={$css(`font-size:12px;line-height:17px;color:${v.d?.pvd?.sFg ?? ''}`)}
                                        >
                                          {$t(v.d?.pvd?.short)}
                                        </span>
                                      </div>
                                      <div style={{ display: 'flex', flexDirection: 'column', padding: '0 14px' }}>
                                        {$for(v, v.d?.pvd?.info, 'r', (v) => (
                                          <>
                                            <div
                                              style={{
                                                display: 'flex',
                                                gap: '8px',
                                                padding: '8px 0',
                                                borderTop: '1px solid var(--border)',
                                              }}
                                            >
                                              <span
                                                aria-hidden="true"
                                                style={{
                                                  display: 'flex',
                                                  color: 'var(--muted-foreground)',
                                                  marginTop: '1px',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name={v.r?.icon} />
                                              </span>
                                              <span
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '1px',
                                                }}
                                              >
                                                <span style={{ fontSize: '11px', fontWeight: '600' }}>
                                                  {$t(v.r?.k)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontSize: '11px',
                                                    lineHeight: '15px',
                                                    color: 'var(--muted-foreground)',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.r?.v)}
                                                </span>
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                      </div>
                                      <div style={{ padding: '0 14px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                          <span style={{ fontSize: '11px', fontWeight: '600' }}>
                                            {'What you need to know'}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '11px',
                                              lineHeight: '15px',
                                              color: 'var(--muted-foreground)',
                                              display: '-webkit-box',
                                              WebkitLineClamp: '3',
                                              WebkitBoxOrient: 'vertical',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {$t(v.d?.pvd?.terms)}
                                          </span>
                                        </div>
                                      </div>
                                    </div>{' '}
                                    <div
                                      style={{
                                        flex: 'none',
                                        padding: '10px 14px 14px',
                                        borderTop: '1px solid var(--border)',
                                      }}
                                    >
                                      <span
                                        style={$css(
                                          `height:34px;display:flex;align-items:center;justify-content:center;border-radius:${v.d?.pvd?.ctaR ?? ''};background:var(--primary);color:var(--primary-foreground);font-size:12px;font-weight:600`,
                                        )}
                                      >
                                        {$t(v.d?.pvd?.cta)}
                                      </span>
                                    </div>{' '}
                                  </div>
                                </div>
                              </>
                            ) : null}{' '}
                            {v.d?.pvd?.isDesk ? (
                              <>
                                <div
                                  style={{
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    background: 'var(--background)',
                                    border: '1px solid var(--border)',
                                    boxShadow: '0 10px 30px -18px rgba(0,0,0,.35)',
                                  }}
                                >
                                  {' '}
                                  <div
                                    style={{
                                      height: '24px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '5px',
                                      padding: '0 10px',
                                      background: 'var(--muted)',
                                      borderBottom: '1px solid var(--border)',
                                    }}
                                  >
                                    <span
                                      style={{
                                        width: '7px',
                                        height: '7px',
                                        borderRadius: '999px',
                                        background: '#ff5f57',
                                      }}
                                    />
                                    <span
                                      style={{
                                        width: '7px',
                                        height: '7px',
                                        borderRadius: '999px',
                                        background: '#febc2e',
                                      }}
                                    />
                                    <span
                                      style={{
                                        width: '7px',
                                        height: '7px',
                                        borderRadius: '999px',
                                        background: '#28c840',
                                      }}
                                    />
                                    <span
                                      style={{
                                        flex: '1',
                                        marginLeft: '8px',
                                        height: '14px',
                                        borderRadius: '6px',
                                        background: 'var(--background)',
                                        fontSize: '8px',
                                        lineHeight: '14px',
                                        padding: '0 6px',
                                        color: 'var(--muted-foreground)',
                                        overflow: 'hidden',
                                        whiteSpace: 'nowrap',
                                        textOverflow: 'ellipsis',
                                      }}
                                    >
                                      {$t(v.d?.pvd?.url)}
                                    </span>
                                  </div>{' '}
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      padding: '8px 12px',
                                      borderBottom: '1px solid var(--border)',
                                      fontSize: '9px',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    <span style={{ fontSize: '11px', fontWeight: '800', color: '#e4002b' }}>
                                      {'TECHCOMBANK'}
                                    </span>
                                    <span>{'Dining'}</span>
                                    <span>{'Travel'}</span>
                                    <span>{'Lifestyle'}</span>
                                    <span style={{ flex: '1' }} />
                                    <Ext $c={DS.Icon} name="search" />
                                  </div>{' '}
                                  <div
                                    style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px' }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '11px',
                                        fontWeight: '600',
                                        letterSpacing: '.04em',
                                        textTransform: 'uppercase',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      {$t(v.d?.pvd?.merchant)}
                                    </span>
                                    <span
                                      style={$css(
                                        `font-size:14px;line-height:1.3;font-weight:700;color:${v.d?.pvd?.tFg ?? ''};overflow-wrap:anywhere`,
                                      )}
                                    >
                                      {$t(v.d?.pvd?.title)}
                                    </span>
                                    <span style={$css(`font-size:12px;line-height:17px;color:${v.d?.pvd?.sFg ?? ''}`)}>
                                      {$t(v.d?.pvd?.short)}
                                    </span>
                                    <div
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)',
                                        gap: '10px',
                                        alignItems: 'start',
                                      }}
                                    >
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <div
                                          style={$css(
                                            `position:relative;aspect-ratio:3 / 2;border-radius:8px;overflow:hidden;background:${v.d?.pvd?.bg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--muted-foreground);border:1px solid var(--border);box-sizing:border-box`,
                                          )}
                                        >
                                          <span aria-hidden="true" style={{ display: 'flex', opacity: '.9' }}>
                                            <Ext $c={DS.Icon} name={v.d?.pvd?.catIcon} />
                                          </span>
                                          {v.d?.pvd?.hasBenefit ? (
                                            <>
                                              <span
                                                style={{
                                                  position: 'absolute',
                                                  left: '10px',
                                                  top: '10px',
                                                  height: '22px',
                                                  padding: '0 9px',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  borderRadius: '999px',
                                                  background: 'rgba(255,255,255,.92)',
                                                  color: '#3b1a6b',
                                                  fontSize: '11px',
                                                  fontWeight: '700',
                                                }}
                                              >
                                                {$t(v.d?.pvd?.benefit)}
                                              </span>
                                            </>
                                          ) : null}
                                          <span
                                            style={{
                                              position: 'absolute',
                                              right: '10px',
                                              bottom: '8px',
                                              fontSize: '10px',
                                              opacity: '.85',
                                            }}
                                          >
                                            {$t(v.d?.pvd?.bannerName)}
                                          </span>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                          <span style={{ fontSize: '11px', fontWeight: '600' }}>
                                            {'What you need to know'}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '11px',
                                              lineHeight: '15px',
                                              color: 'var(--muted-foreground)',
                                              display: '-webkit-box',
                                              WebkitLineClamp: '3',
                                              WebkitBoxOrient: 'vertical',
                                              overflow: 'hidden',
                                            }}
                                          >
                                            {$t(v.d?.pvd?.terms)}
                                          </span>
                                        </div>
                                      </div>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          padding: '8px 10px',
                                          borderRadius: '8px',
                                          border: '1px solid var(--border)',
                                        }}
                                      >
                                        {$for(v, v.d?.pvd?.info, 'r', (v) => (
                                          <>
                                            <div
                                              style={{
                                                display: 'flex',
                                                gap: '8px',
                                                padding: '8px 0',
                                                borderTop: '1px solid var(--border)',
                                              }}
                                            >
                                              <span
                                                aria-hidden="true"
                                                style={{
                                                  display: 'flex',
                                                  color: 'var(--muted-foreground)',
                                                  marginTop: '1px',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name={v.r?.icon} />
                                              </span>
                                              <span
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '1px',
                                                }}
                                              >
                                                <span style={{ fontSize: '11px', fontWeight: '600' }}>
                                                  {$t(v.r?.k)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontSize: '11px',
                                                    lineHeight: '15px',
                                                    color: 'var(--muted-foreground)',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.r?.v)}
                                                </span>
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                        <div style={{ paddingTop: '8px' }}>
                                          <span
                                            style={$css(
                                              `height:34px;display:flex;align-items:center;justify-content:center;border-radius:${v.d?.pvd?.ctaR ?? ''};background:var(--primary);color:var(--primary-foreground);font-size:12px;font-weight:600`,
                                            )}
                                          >
                                            {$t(v.d?.pvd?.cta)}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>{' '}
                                  <div
                                    style={{
                                      padding: '10px 12px',
                                      background: 'var(--muted)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      alignItems: 'center',
                                      gap: '2px',
                                    }}
                                  >
                                    <span style={{ fontSize: '8px', color: 'var(--muted-foreground)' }}>
                                      {'Our partner'}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        letterSpacing: '.08em',
                                        textTransform: 'uppercase',
                                      }}
                                    >
                                      {$t(v.d?.pvd?.merchant)}
                                    </span>
                                  </div>{' '}
                                </div>
                              </>
                            ) : null}{' '}
                          </aside>{' '}
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.dt?.geo ? (
                      <>
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '0' }}>
                          {$for(v, v.d?.brands, 'b', (v) => (
                            <>
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  minWidth: '0',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--glass-border, var(--border))',
                                  boxShadow: 'var(--glass-shadow)',
                                  padding: '24px 28px',
                                  gap: '16px',
                                }}
                              >
                                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: '64px',
                                      height: '64px',
                                      flex: 'none',
                                      borderRadius: '20px',
                                      overflow: 'hidden',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: '#fff',
                                      border: '1px solid var(--border)',
                                      boxSizing: 'border-box',
                                    }}
                                  >
                                    {v.b?.hasLogo ? (
                                      <>
                                        <img
                                          src={v.b?.logo}
                                          alt=""
                                          style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'contain',
                                            padding: '6px',
                                            boxSizing: 'border-box',
                                          }}
                                        />
                                      </>
                                    ) : null}
                                    {v.b?.noLogo ? (
                                      <>
                                        <span style={{ fontSize: '18px', fontWeight: '600', color: 'var(--primary)' }}>
                                          {$t(v.b?.ini)}
                                        </span>
                                      </>
                                    ) : null}
                                  </span>
                                  <span
                                    style={{
                                      flex: '1 1 240px',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '4px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        fontWeight: '600',
                                        letterSpacing: '0.06em',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      {'BRAND'}
                                    </span>
                                    <span style={{ fontSize: '20px', lineHeight: '28px', fontWeight: '600' }}>
                                      {$t(v.b?.name)}
                                    </span>
                                    <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                      <>
                                        {$t(v.b?.cat)}
                                        {' · Merchant '}
                                      </>
                                      <button
                                        type="button"
                                        onClick={v.b?.goMer}
                                        style={{
                                          padding: '0',
                                          border: 'none',
                                          background: 'none',
                                          font: 'inherit',
                                          color: 'var(--foreground)',
                                          cursor: 'pointer',
                                          textDecoration: 'underline',
                                          textDecorationColor: 'var(--border)',
                                          textUnderlineOffset: '3px',
                                        }}
                                        className={$cx(undefined, P3)}
                                      >
                                        {$t(v.b?.merchant)}
                                      </button>
                                    </span>
                                  </span>
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="outline"
                                    onClick={v.b?.open}
                                    title={v.b?.openTip}
                                    style={{
                                      flex: 'none',
                                      height: '40px',
                                      padding: '0 18px',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '6px',
                                      borderRadius: '999px',
                                      border: '1px solid var(--glass-border, var(--border))',
                                      background: 'var(--background)',
                                      color: 'var(--foreground)',
                                      font: 'inherit',
                                      fontSize: '14px',
                                      fontWeight: '500',
                                      cursor: 'pointer',
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    {'View brand'}
                                    <Ext $c={DS.Icon} name="arrow-up-right" />
                                  </button>
                                </div>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,160px),1fr))',
                                    borderTop: '1px solid var(--glass-border, var(--border))',
                                    paddingTop: '16px',
                                    gap: '16px',
                                  }}
                                >
                                  <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Outlets in this offer'}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '20px',
                                        fontWeight: '600',
                                        fontVariantNumeric: 'tabular-nums',
                                      }}
                                    >
                                      <>{$t(v.d?.locInN)} </>
                                      <span
                                        style={{
                                          fontSize: '14px',
                                          fontWeight: '400',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        <>
                                          {'of '}
                                          {$t(v.d?.locTot)}
                                        </>
                                      </span>
                                    </span>
                                  </span>
                                  <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Cities'}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '20px',
                                        fontWeight: '600',
                                        fontVariantNumeric: 'tabular-nums',
                                      }}
                                    >
                                      {$t(v.d?.locCities)}
                                    </span>
                                  </span>
                                  <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Coverage'}
                                    </span>
                                    <span
                                      style={$css(
                                        `display:inline-flex;align-self:flex-start;align-items:center;gap:6px;height:24px;margin-top:4px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.b?.tone ?? ''}-bg);color:var(--status-${v.b?.tone ?? ''}-fg)`,
                                      )}
                                    >
                                      <span
                                        style={$css(
                                          `width:6px;height:6px;border-radius:999px;background:var(--status-${v.b?.tone ?? ''}-dot)`,
                                        )}
                                      />
                                      {$t(v.b?.st)}
                                    </span>
                                  </span>
                                </div>
                              </div>
                            </>
                          ))}
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              minWidth: '0',
                              padding: '20px 24px',
                              gap: '14px',
                              borderRadius: '28px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--glass-border, var(--border))',
                              boxShadow: 'var(--glass-shadow)',
                            }}
                          >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                              <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                                {'Outlets'}
                              </span>
                              <span role="note" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {'Every outlet of this brand. Customers can use the offer only at included outlets.'}
                              </span>
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '10px 12px',
                                padding: '0',
                              }}
                            >
                              <span
                                style={{
                                  order: '2',
                                  position: 'relative',
                                  display: 'flex',
                                  flex: '0 1 200px',
                                  minWidth: '160px',
                                }}
                              >
                                <select
                                  data-slot="native-select"
                                  aria-label="Filter"
                                  value={$val(v.tb_dloc?.f)}
                                  onChange={v.tb_dloc?.setF}
                                  style={{
                                    width: '100%',
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 36px 0 16px',
                                    boxSizing: 'border-box',
                                    appearance: 'none',
                                    WebkitAppearance: 'none',
                                    border: '1px solid var(--input, var(--border))',
                                    backgroundColor: 'var(--background)',
                                    color: 'var(--foreground)',
                                    fontSize: '14px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {$for(v, v.tb_dloc?.opts, 'o', (v) => (
                                    <>
                                      <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                    </>
                                  ))}
                                </select>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    right: '14px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    display: 'flex',
                                    color: 'var(--muted-foreground)',
                                    pointerEvents: 'none',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="chevron-down" />
                                </span>
                              </span>
                              <span
                                style={{ position: 'relative', display: 'flex', flex: '1 1 240px', minWidth: '200px' }}
                              >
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
                                  <Ext $c={DS.Icon} name="search" />
                                </span>
                                <input
                                  data-slot="input"
                                  type="search"
                                  value={$val(v.tb_dloc?.q)}
                                  onChange={v.tb_dloc?.setQ}
                                  placeholder="Outlet, address or city"
                                  aria-label="Search"
                                  style={{
                                    width: '100%',
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 16px 0 42px',
                                    boxSizing: 'border-box',
                                    background: 'var(--background)',
                                    color: 'var(--foreground)',
                                    border: '1px solid var(--input, var(--border))',
                                    fontSize: '14px',
                                  }}
                                />
                              </span>
                            </div>
                            <div
                              data-slot="table-container"
                              style={{
                                width: '100%',
                                overflowX: 'auto',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                background: 'var(--background)',
                              }}
                            >
                              <table data-slot="table" style={{ width: '100%', minWidth: '720px' }}>
                                <thead data-slot="table-header">
                                  <tr data-slot="table-row">
                                    <th data-slot="table-head">{'Outlet'}</th>
                                    <th data-slot="table-head">{'Address'}</th>
                                    <th data-slot="table-head">{'City'}</th>
                                    <th data-slot="table-head">{'Status'}</th>
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.d?.locs, 'l', (v) => (
                                    <>
                                      <tr data-slot="table-row">
                                        <td data-slot="table-cell">
                                          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={$css(`font-weight:500;color:${v.l?.fg ?? ''}`)}>
                                              {$t(v.l?.outlet)}
                                            </span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {$t(v.l?.site)}
                                            </span>
                                          </span>
                                        </td>
                                        <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                          {$t(v.l?.addr)}
                                        </td>
                                        <td data-slot="table-cell">{$t(v.l?.city)}</td>
                                        <td data-slot="table-cell">
                                          <span
                                            style={$css(
                                              `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.l?.tone ?? ''}-bg);color:var(--status-${v.l?.tone ?? ''}-fg)`,
                                            )}
                                          >
                                            <span
                                              style={$css(
                                                `width:6px;height:6px;border-radius:999px;background:var(--status-${v.l?.tone ?? ''}-dot)`,
                                              )}
                                            />
                                            {$t(v.l?.st)}
                                          </span>
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                              {v.tb_dloc?.empty ? (
                                <>
                                  <div
                                    style={{
                                      padding: '28px 24px',
                                      textAlign: 'center',
                                      fontSize: '14px',
                                      color: 'var(--muted-foreground)',
                                      borderTop: '1px solid var(--border)',
                                    }}
                                  >
                                    {'No outlets match this search or filter.'}
                                  </div>
                                </>
                              ) : null}
                            </div>
                            {v.tb_dloc?.pg?.show ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 0 0',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.tb_dloc?.pg?.range)}
                                  </span>
                                  <nav
                                    role="navigation"
                                    aria-label="Pagination"
                                    data-slot="pagination"
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'flex-end',
                                      width: 'auto',
                                      margin: '0 0 0 auto',
                                    }}
                                  >
                                    <ul
                                      data-slot="pagination-content"
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: '4px',
                                        margin: '0',
                                        padding: '0',
                                        listStyle: 'none',
                                      }}
                                    >
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          data-variant="ghost"
                                          onClick={v.tb_dloc?.pg?.prev}
                                          disabled={v.tb_dloc?.pg?.prevDis}
                                          aria-label="Go to previous page"
                                          style={$css(
                                            `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_dloc?.pg?.prevOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <Ext $c={DS.Icon} name="chevron-left" />
                                          <span>{'Previous'}</span>
                                        </button>
                                      </li>
                                      {$for(v, v.tb_dloc?.pg?.items, 'it', (v) => (
                                        <>
                                          <li data-slot="pagination-item">
                                            {v.it?.isNum ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="pagination-link"
                                                  aria-current={v.it?.cur}
                                                  onClick={v.it?.go}
                                                  style={$css(
                                                    `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                                  )}
                                                  className={$cx(undefined, P2)}
                                                >
                                                  {$t(v.it?.n)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.it?.isEll ? (
                                              <>
                                                <span
                                                  data-slot="pagination-ellipsis"
                                                  aria-hidden="true"
                                                  style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {'…'}
                                                </span>
                                              </>
                                            ) : null}
                                          </li>
                                        </>
                                      ))}
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          onClick={v.tb_dloc?.pg?.next}
                                          disabled={v.tb_dloc?.pg?.nextDis}
                                          aria-label="Go to next page"
                                          style={$css(
                                            `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_dloc?.pg?.nextOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <span>{'Next'}</span>
                                          <Ext $c={DS.Icon} name="chevron-right" />
                                        </button>
                                      </li>
                                    </ul>
                                  </nav>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.dt?.audit ? (
                      <>
                        {' '}
                        <div
                          style={{
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            borderRadius: '16px',
                            background: 'var(--card)',
                            border: '1px solid var(--border)',
                            overflow: 'hidden',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                            <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                              {'Audit log'}
                            </span>
                            <span
                              data-info-tip="Every configuration change to this offer: who made it, when, on which version and what it changed from and to. Publishing and activating are logged here too. Campaigns keep the version they were set up with."
                              tabindex="0"
                              role="img"
                              aria-label="About the audit log"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                            >
                              <Ext $c={DS.Icon} name="info" />
                            </span>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '10px 12px',
                              padding: '16px 24px',
                            }}
                          >
                            <span
                              style={{
                                order: '2',
                                position: 'relative',
                                display: 'flex',
                                flex: '0 1 200px',
                                minWidth: '160px',
                              }}
                            >
                              <select
                                data-slot="native-select"
                                aria-label="Filter"
                                value={$val(v.tb_daud?.f)}
                                onChange={v.tb_daud?.setF}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 36px 0 16px',
                                  boxSizing: 'border-box',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  border: '1px solid var(--input, var(--border))',
                                  backgroundColor: 'var(--background)',
                                  color: 'var(--foreground)',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.tb_daud?.opts, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                  </>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '14px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </span>
                            <span
                              style={{ position: 'relative', display: 'flex', flex: '1 1 240px', minWidth: '200px' }}
                            >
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
                                <Ext $c={DS.Icon} name="search" />
                              </span>
                              <input
                                data-slot="input"
                                type="search"
                                value={$val(v.tb_daud?.q)}
                                onChange={v.tb_daud?.setQ}
                                placeholder="Person, action, field or change"
                                aria-label="Search"
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px 0 42px',
                                  boxSizing: 'border-box',
                                  background: 'var(--background)',
                                  color: 'var(--foreground)',
                                  border: '1px solid var(--input, var(--border))',
                                  fontSize: '14px',
                                }}
                              />
                            </span>
                          </div>
                          <div
                            data-tbl-box=""
                            style={{
                              margin: '0 24px 24px',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                              background: 'var(--background)',
                            }}
                          >
                            <div data-slot="table-container" style={{ overflowX: 'auto' }}>
                              <table
                                data-slot="table"
                                style={{
                                  width: '100%',
                                  minWidth: '920px',
                                  borderCollapse: 'collapse',
                                  fontSize: '14px',
                                }}
                              >
                                <thead data-slot="table-header">
                                  <tr
                                    data-slot="table-row"
                                    style={{ textAlign: 'left', color: 'var(--muted-foreground)', fontSize: '12px' }}
                                  >
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '10px 12px 10px 24px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'When'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Person'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Action'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Version'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '9px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Field'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{
                                        padding: '10px 24px 10px 12px',
                                        fontWeight: '500',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {'Change'}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.d?.audit, 'a', (v) => (
                                    <>
                                      <tr data-slot="table-row" className={$cx(undefined, P1)}>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 12px 12px 24px',
                                            borderTop: '1px solid var(--border)',
                                            color: 'var(--muted-foreground)',
                                            fontVariantNumeric: 'tabular-nums',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.at)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            fontSize: '13px',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.who)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            fontWeight: '500',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.act)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '13px',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.ver)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.a?.field)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 24px 12px 12px',
                                            borderTop: '1px solid var(--border)',
                                            color: 'var(--muted-foreground)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.a?.change)}
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            {v.tb_daud?.pg?.show ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 24px',
                                    borderTop: '1px solid var(--border)',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.tb_daud?.pg?.range)}
                                  </span>
                                  <nav
                                    role="navigation"
                                    aria-label="Pagination"
                                    data-slot="pagination"
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'flex-end',
                                      width: 'auto',
                                      margin: '0 0 0 auto',
                                    }}
                                  >
                                    <ul
                                      data-slot="pagination-content"
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: '4px',
                                        margin: '0',
                                        padding: '0',
                                        listStyle: 'none',
                                      }}
                                    >
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          data-variant="ghost"
                                          onClick={v.tb_daud?.pg?.prev}
                                          disabled={v.tb_daud?.pg?.prevDis}
                                          aria-label="Go to previous page"
                                          style={$css(
                                            `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_daud?.pg?.prevOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <Ext $c={DS.Icon} name="chevron-left" />
                                          <span>{'Previous'}</span>
                                        </button>
                                      </li>
                                      {$for(v, v.tb_daud?.pg?.items, 'it', (v) => (
                                        <>
                                          <li data-slot="pagination-item">
                                            {v.it?.isNum ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="pagination-link"
                                                  aria-current={v.it?.cur}
                                                  onClick={v.it?.go}
                                                  style={$css(
                                                    `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                                  )}
                                                  className={$cx(undefined, P2)}
                                                >
                                                  {$t(v.it?.n)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.it?.isEll ? (
                                              <>
                                                <span
                                                  data-slot="pagination-ellipsis"
                                                  aria-hidden="true"
                                                  style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {'…'}
                                                </span>
                                              </>
                                            ) : null}
                                          </li>
                                        </>
                                      ))}
                                      <li data-slot="pagination-item">
                                        <button
                                          type="button"
                                          data-slot="pagination-link"
                                          onClick={v.tb_daud?.pg?.next}
                                          disabled={v.tb_daud?.pg?.nextDis}
                                          aria-label="Go to next page"
                                          style={$css(
                                            `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_daud?.pg?.nextOp ?? ''}`,
                                          )}
                                          className={$cx(undefined, P2)}
                                        >
                                          <span>{'Next'}</span>
                                          <Ext $c={DS.Icon} name="chevron-right" />
                                        </button>
                                      </li>
                                    </ul>
                                  </nav>
                                </div>
                              </>
                            ) : null}
                          </div>
                          {v.tb_daud?.empty ? (
                            <>
                              <div
                                style={{
                                  padding: '28px 24px',
                                  textAlign: 'center',
                                  fontSize: '14px',
                                  color: 'var(--muted-foreground)',
                                  borderTop: '1px solid var(--border)',
                                }}
                              >
                                {'Nothing matches this search or filter.'}
                              </div>
                            </>
                          ) : null}
                        </div>{' '}
                      </>
                    ) : null}{' '}
                  </div>
                </div>
              </>
            ) : null}
            {v.notDetail ? (
              <>
                {' '}
                <section
                  aria-label="Offer Hub"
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
                  {' '}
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
                    <div
                      style={{ flex: '1 1 360px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '8px' }}
                    >
                      {' '}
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
                        {'Offer Hub'}
                      </h1>{' '}
                      <span style={{ fontSize: '17px', lineHeight: '26px', fontWeight: '500', color: '#fff' }}>
                        {'Your own offers and offers granted to Techcombank Benefits'}
                      </span>{' '}
                    </div>{' '}
                    <div style={{ flex: 'none', display: 'flex', alignItems: 'center' }}>
                      {' '}
                      <button
                        type="button"
                        onClick={v.openNew}
                        style={{
                          flex: 'none',
                          whiteSpace: 'nowrap',
                          height: '40px',
                          padding: '0 18px',
                          boxShadow: '0 6px 18px -6px rgba(20,6,45,.45)',
                          borderRadius: '999px',
                          border: 'none',
                          background: '#fff',
                          color: 'var(--primary)',
                          fontSize: '14px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <Ext $c={DS.Icon} name="plus" />
                        {'New offer'}
                      </button>{' '}
                    </div>{' '}
                  </div>{' '}
                </section>{' '}
                <div
                  data-variant="line"
                  data-slot="tabs-list"
                  role="tablist"
                  data-ub-tabs=""
                  aria-label="Offer Hub"
                  style={{
                    alignSelf: 'stretch',
                    width: '100%',
                    flex: 'none',
                    display: 'flex',
                    gap: '4px',
                    padding: '0',
                    borderBottom: '1px solid var(--border)',
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    scrollbarWidth: 'none',
                    maxWidth: '100%',
                    boxSizing: 'border-box',
                    justifyContent: 'flex-start',
                    alignItems: 'stretch',
                    height: 'auto',
                    borderRadius: '0',
                  }}
                >
                  {' '}
                  {$for(v, v.tabs, 't', (v) => (
                    <>
                      <button
                        data-state={v.t?.st}
                        data-slot="tabs-trigger"
                        type="button"
                        role="tab"
                        aria-selected={v.t?.sel}
                        onClick={v.t?.go}
                        style={$css(
                          `flex:none;white-space:nowrap;display:flex;align-items:center;gap:6px;height:38px;padding:0 16px;border:none;border-radius:999px;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};font:inherit;font-size:14px;font-weight:500;cursor:pointer`,
                        )}
                      >
                        {$t(v.t?.label)}
                      </button>
                    </>
                  ))}{' '}
                </div>{' '}
                {v.isCat ? (
                  <>
                    {'  '}
                    <div style={{ containerType: 'inline-size' }}>
                      <div
                        data-ub-bento=""
                        data-bc-skin="card"
                        data-bc-n="5"
                        style={{
                          gridTemplateColumns: 'minmax(0,.62fr) repeat(2,minmax(0,1fr))',
                          gridAutoRows: 'minmax(118px,auto)',
                        }}
                      >
                        {$for(v, v.kpis, 'k', (v) => (
                          <>
                            <button
                              type="button"
                              className="ub-bc ub-lg"
                              onClick={v.k?.go}
                              aria-label={v.k?.aria}
                              style={{
                                '--bc-blob': 'color-mix(in oklab, var(--primary) 46%, white)',
                                '--bc-blob2': 'color-mix(in oklab, var(--primary) 72%, white)',
                                border: 'none',
                                background: 'none',
                                textAlign: 'left',
                                font: 'inherit',
                                color: 'var(--foreground)',
                                cursor: 'pointer',
                                justifyContent: 'flex-start',
                              }}
                            >
                              <span aria-hidden="true" className="ub-bc-b2" />
                              <span aria-hidden="true" data-sc-pat="" />
                              <span
                                aria-hidden="true"
                                data-sc-art=""
                                style={$css(
                                  `-webkit-mask:url('assets/icons/phosphor/${v.k?.mc?.icon ?? ''}-fill.svg') center/contain no-repeat;mask:url('assets/icons/phosphor/${v.k?.mc?.icon ?? ''}-fill.svg') center/contain no-repeat`,
                                )}
                              />
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '4px',
                                  minWidth: '0',
                                  paddingRight: '56px',
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '0' }}>
                                  <span
                                    style={$css(
                                      `font-size:36px;line-height:42px;font-weight:600;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;white-space:nowrap;color:${v.k?.mc?.vc ?? ''}`,
                                    )}
                                  >
                                    {$t(v.k?.mc?.value)}
                                  </span>
                                  {v.k?.mc?.hasUnit ? (
                                    <>
                                      <span
                                        style={{
                                          fontSize: '14px',
                                          lineHeight: '20px',
                                          fontWeight: '500',
                                          color: 'var(--muted-foreground)',
                                          whiteSpace: 'nowrap',
                                        }}
                                      >
                                        {$t(v.k?.mc?.unit)}
                                      </span>
                                    </>
                                  ) : null}
                                </span>
                                <span
                                  style={{
                                    minWidth: '0',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    fontWeight: '500',
                                    color: 'var(--foreground)',
                                    opacity: '.82',
                                  }}
                                >
                                  {$t(v.k?.mc?.label)}
                                </span>
                              </div>
                            </button>
                          </>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}{' '}
                {v.isCat ? (
                  <>
                    {' '}
                    <div
                      style={{
                        minWidth: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--glass-border, var(--border))',
                        boxShadow: 'var(--glass-shadow)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                        <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                          {'Offer catalog'}
                        </span>
                      </div>{' '}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '10px 12px',
                          padding: '16px 24px',
                        }}
                      >
                        {' '}
                        <span style={{ position: 'relative', display: 'flex', flex: '0 1 190px', minWidth: '150px' }}>
                          <select
                            data-slot="native-select"
                            aria-label="Owner"
                            value={$val(v.own)}
                            onChange={v.setOwn}
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 36px 0 16px',
                              boxSizing: 'border-box',
                              appearance: 'none',
                              WebkitAppearance: 'none',
                              border: '1px solid var(--input, var(--border))',
                              backgroundColor: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                              cursor: 'pointer',
                            }}
                          >
                            {$for(v, v.ownOpts, 'o', (v) => (
                              <>
                                <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                              </>
                            ))}
                          </select>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              right: '14px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              color: 'var(--muted-foreground)',
                              pointerEvents: 'none',
                            }}
                          >
                            <Ext $c={DS.Icon} name="chevron-down" />
                          </span>
                        </span>{' '}
                        <span style={{ position: 'relative', display: 'flex', flex: '0 1 190px', minWidth: '150px' }}>
                          <select
                            data-slot="native-select"
                            aria-label="Status"
                            value={$val(v.fStatus)}
                            onChange={v.setStatus}
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 36px 0 16px',
                              boxSizing: 'border-box',
                              appearance: 'none',
                              WebkitAppearance: 'none',
                              border: '1px solid var(--input, var(--border))',
                              backgroundColor: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                              cursor: 'pointer',
                            }}
                          >
                            {$for(v, v.statusOpts, 'o', (v) => (
                              <>
                                <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                              </>
                            ))}
                          </select>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              right: '14px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              color: 'var(--muted-foreground)',
                              pointerEvents: 'none',
                            }}
                          >
                            <Ext $c={DS.Icon} name="chevron-down" />
                          </span>
                        </span>{' '}
                        <span style={{ position: 'relative', display: 'flex', flex: '0 1 190px', minWidth: '150px' }}>
                          <select
                            data-slot="native-select"
                            aria-label="Category"
                            value={$val(v.fCat)}
                            onChange={v.setCat}
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 36px 0 16px',
                              boxSizing: 'border-box',
                              appearance: 'none',
                              WebkitAppearance: 'none',
                              border: '1px solid var(--input, var(--border))',
                              backgroundColor: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                              cursor: 'pointer',
                            }}
                          >
                            {$for(v, v.catOpts, 'o', (v) => (
                              <>
                                <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                              </>
                            ))}
                          </select>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              right: '14px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              color: 'var(--muted-foreground)',
                              pointerEvents: 'none',
                            }}
                          >
                            <Ext $c={DS.Icon} name="chevron-down" />
                          </span>
                        </span>{' '}
                        <label style={{ position: 'relative', flex: '1 1 240px', minWidth: '200px', display: 'flex' }}>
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
                            <Ext $c={DS.Icon} name="search" />
                          </span>
                          <input
                            data-slot="input"
                            type="search"
                            value={$val(v.q)}
                            onChange={v.setQ}
                            placeholder="Search by offer, code or merchant"
                            aria-label="Search offers"
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px 0 42px',
                              boxSizing: 'border-box',
                              border: '1px solid var(--input, var(--border))',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                            }}
                          />
                        </label>
                      </div>{' '}
                      <div
                        data-tbl-box=""
                        style={{
                          margin: '0 24px 24px',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          background: 'var(--background)',
                        }}
                      >
                        <div data-slot="table-container" style={{ width: '100%', overflowX: 'auto' }}>
                          <table data-slot="table" style={{ width: '100%', minWidth: '1870px', tableLayout: 'fixed' }}>
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                <th data-slot="table-head" style={{ width: '360px' }}>
                                  {'Offer'}
                                </th>
                                <th data-slot="table-head" style={{ width: '200px' }}>
                                  {'Owner'}
                                </th>
                                <th data-slot="table-head" style={{ width: '200px' }}>
                                  {'Benefit'}
                                </th>
                                <th data-slot="table-head" style={{ width: '140px' }}>
                                  {'Redemption'}
                                </th>
                                <th data-slot="table-head" style={{ width: '180px' }}>
                                  {'Distribution'}
                                </th>
                                <th data-slot="table-head" style={{ width: '330px', whiteSpace: 'nowrap' }}>
                                  {'Permissions'}
                                </th>
                                <th data-slot="table-head" style={{ width: '180px', whiteSpace: 'nowrap' }}>
                                  {'Grant ends'}
                                </th>
                                <th data-slot="table-head" style={{ width: '110px', textAlign: 'right' }}>
                                  {'Campaigns'}
                                </th>
                                <th data-slot="table-head" style={{ width: '170px' }}>
                                  {'Status'}
                                </th>
                              </tr>
                            </thead>
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.rows, 'r', (v) => (
                                <>
                                  <tr
                                    data-slot="table-row"
                                    onClick={v.r?.open}
                                    style={$css(`cursor:pointer;background:${v.r?.hl ?? ''}`)}
                                  >
                                    {' '}
                                    <td data-slot="table-cell" style={{ whiteSpace: 'normal', overflow: 'hidden' }}>
                                      <div
                                        style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '0' }}
                                      >
                                        {v.r?.bnImg ? (
                                          <>
                                            <img
                                              src={v.r?.bn}
                                              alt=""
                                              width="72"
                                              height="48"
                                              style={{
                                                flex: 'none',
                                                width: '72px',
                                                aspectRatio: '3/2',
                                                height: 'auto',
                                                borderRadius: '8px',
                                                objectFit: 'cover',
                                                background: 'var(--muted)',
                                                border: '1px solid var(--border)',
                                              }}
                                            />
                                          </>
                                        ) : null}
                                        {v.r?.bnPh ? (
                                          <>
                                            <span
                                              aria-hidden="true"
                                              style={{
                                                flex: 'none',
                                                display: 'flex',
                                                width: '72px',
                                                aspectRatio: '3/2',
                                                borderRadius: '8px',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                background: 'var(--muted)',
                                                color: 'var(--muted-foreground)',
                                                border: '1px solid var(--border)',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="image" />
                                            </span>
                                          </>
                                        ) : null}
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            minWidth: '0',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontWeight: '600',
                                              whiteSpace: 'normal',
                                              overflowWrap: 'anywhere',
                                            }}
                                          >
                                            {$t(v.r?.name)}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '12px',
                                              color: 'var(--muted-foreground)',
                                              whiteSpace: 'normal',
                                              overflowWrap: 'anywhere',
                                            }}
                                          >
                                            <span style={{ fontFamily: 'var(--font-mono)' }}>{$t(v.r?.id)}</span>
                                            <>
                                              {' · '}
                                              {$t(v.r?.merchant)}
                                              {' · '}
                                              {$t(v.r?.cat)}
                                            </>
                                          </span>
                                        </div>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '4px',
                                          alignItems: 'flex-start',
                                        }}
                                      >
                                        <span>{$t(v.r?.owner)}</span>
                                        <span
                                          style={$css(
                                            `height:20px;padding:0 8px;display:inline-flex;align-items:center;border-radius:999px;font-size:11px;font-weight:600;white-space:nowrap;background:${v.r?.obg ?? ''};color:${v.r?.ofg ?? ''}`,
                                          )}
                                        >
                                          {$t(v.r?.ownLabel)}
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontWeight: '600', whiteSpace: 'nowrap' }}>
                                          {$t(v.r?.benefit)}
                                        </span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.r?.btype)}
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                      {$t(v.r?.method)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span style={{ fontSize: '13px' }}>{$t(v.r?.dist)}</span>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                      {v.r?.permFull ? (
                                        <>
                                          <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                            {'Full access (owner)'}
                                          </span>
                                        </>
                                      ) : null}
                                      {v.r?.permList ? (
                                        <>
                                          <div style={{ display: 'inline-flex', flexWrap: 'nowrap', gap: '6px' }}>
                                            {$for(v, v.r?.perms, 'p', (v) => (
                                              <>
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;border:1px solid var(--border);background:var(--muted);color:${v.p?.fg ?? ''}`,
                                                  )}
                                                >
                                                  {$t(v.p?.l)}
                                                  <span aria-hidden="true">{$t(v.p?.t)}</span>
                                                </span>
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={$css(
                                        `white-space:nowrap;font-variant-numeric:tabular-nums;font-size:13px;color:${v.r?.endFg ?? ''}`,
                                      )}
                                    >
                                      {$t(v.r?.grantEnd)}
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={$css(
                                        `text-align:right;font-variant-numeric:tabular-nums;font-weight:600;color:${v.r?.campFg ?? ''}`,
                                      )}
                                    >
                                      {$t(v.r?.camps)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span
                                        style={$css(
                                          `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;background:var(--status-${v.r?.tone ?? ''}-bg);color:var(--status-${v.r?.tone ?? ''}-fg);border:1px solid var(--status-${v.r?.tone ?? ''}-border)`,
                                        )}
                                      >
                                        <span
                                          style={$css(
                                            `width:6px;height:6px;border-radius:999px;background:var(--status-${v.r?.tone ?? ''}-dot)`,
                                          )}
                                        />
                                        {$t(v.r?.status)}
                                      </span>
                                    </td>{' '}
                                  </tr>
                                </>
                              ))}{' '}
                            </tbody>
                          </table>{' '}
                          {v.noRows ? (
                            <>
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  gap: '8px',
                                  padding: '32px 16px',
                                  textAlign: 'center',
                                }}
                              >
                                <span style={{ fontSize: '15px', fontWeight: '600' }}>
                                  {'No offers match these filters'}
                                </span>
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="outline"
                                  data-size="sm"
                                  onClick={v.clearF}
                                  style={{ borderRadius: '999px' }}
                                >
                                  {'Clear filters'}
                                </button>
                              </div>
                            </>
                          ) : null}
                        </div>
                        {v.tb_ocat?.pg?.show ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 24px',
                                borderTop: '1px solid var(--border)',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '13px',
                                  color: 'var(--muted-foreground)',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {$t(v.tb_ocat?.pg?.range)}
                              </span>
                              <nav
                                role="navigation"
                                aria-label="Pagination"
                                data-slot="pagination"
                                style={{
                                  display: 'flex',
                                  justifyContent: 'flex-end',
                                  width: 'auto',
                                  margin: '0 0 0 auto',
                                }}
                              >
                                <ul
                                  data-slot="pagination-content"
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: '4px',
                                    margin: '0',
                                    padding: '0',
                                    listStyle: 'none',
                                  }}
                                >
                                  <li data-slot="pagination-item">
                                    <button
                                      type="button"
                                      data-slot="pagination-link"
                                      data-variant="ghost"
                                      onClick={v.tb_ocat?.pg?.prev}
                                      disabled={v.tb_ocat?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_ocat?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P2)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_ocat?.pg?.items, 'it', (v) => (
                                    <>
                                      <li data-slot="pagination-item">
                                        {v.it?.isNum ? (
                                          <>
                                            <button
                                              type="button"
                                              data-slot="pagination-link"
                                              aria-current={v.it?.cur}
                                              onClick={v.it?.go}
                                              style={$css(
                                                `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                              )}
                                              className={$cx(undefined, P2)}
                                            >
                                              {$t(v.it?.n)}
                                            </button>
                                          </>
                                        ) : null}
                                        {v.it?.isEll ? (
                                          <>
                                            <span
                                              data-slot="pagination-ellipsis"
                                              aria-hidden="true"
                                              style={{
                                                width: '36px',
                                                height: '36px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {'…'}
                                            </span>
                                          </>
                                        ) : null}
                                      </li>
                                    </>
                                  ))}
                                  <li data-slot="pagination-item">
                                    <button
                                      type="button"
                                      data-slot="pagination-link"
                                      onClick={v.tb_ocat?.pg?.next}
                                      disabled={v.tb_ocat?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_ocat?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P2)}
                                    >
                                      <span>{'Next'}</span>
                                      <Ext $c={DS.Icon} name="chevron-right" />
                                    </button>
                                  </li>
                                </ul>
                              </nav>
                            </div>
                          </>
                        ) : null}
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.isClaim ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))',
                        gap: '20px',
                        alignItems: 'start',
                      }}
                    >
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
                          padding: '24px 28px',
                          borderRadius: '28px',
                          background: 'var(--glass-bg, var(--card))',
                          WebkitBackdropFilter: 'var(--glass-blur)',
                          backdropFilter: 'var(--glass-blur)',
                          border: '1px solid var(--glass-border, var(--border))',
                          boxShadow: 'var(--glass-shadow)',
                        }}
                      >
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span
                            style={{
                              fontSize: '19px',
                              lineHeight: '26px',
                              fontWeight: '600',
                              letterSpacing: '-0.015em',
                            }}
                          >
                            {'Check a claim'}
                          </span>
                          <span style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                            {'Answer a customer ticket: can this customer use this offer right now, and if not, why.'}
                          </span>
                        </div>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Offer'}</span>
                          <span style={{ position: 'relative', display: 'flex' }}>
                            <select
                              data-slot="native-select"
                              value={$val(v.cOffer)}
                              onChange={v.setCOffer}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 36px 0 16px',
                                boxSizing: 'border-box',
                                appearance: 'none',
                                WebkitAppearance: 'none',
                                border: '1px solid var(--input, var(--border))',
                                backgroundColor: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                cursor: 'pointer',
                              }}
                            >
                              {$for(v, v.offerOpts, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                </>
                              ))}
                            </select>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                right: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                color: 'var(--muted-foreground)',
                                pointerEvents: 'none',
                              }}
                            >
                              <Ext $c={DS.Icon} name="chevron-down" />
                            </span>
                          </span>
                        </label>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Customer'}</span>
                          <span style={{ position: 'relative', display: 'flex' }}>
                            <select
                              data-slot="native-select"
                              value={$val(v.cCus)}
                              onChange={v.setCCus}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 36px 0 16px',
                                boxSizing: 'border-box',
                                appearance: 'none',
                                WebkitAppearance: 'none',
                                border: '1px solid var(--input, var(--border))',
                                backgroundColor: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                cursor: 'pointer',
                              }}
                            >
                              {$for(v, v.cusOpts, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                </>
                              ))}
                            </select>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                right: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                color: 'var(--muted-foreground)',
                                pointerEvents: 'none',
                              }}
                            >
                              <Ext $c={DS.Icon} name="chevron-down" />
                            </span>
                          </span>
                        </label>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Claim time'}</span>
                          <input
                            type="datetime-local"
                            value={$val(v.cTime)}
                            onChange={v.setCTime}
                            style={{
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px',
                              boxSizing: 'border-box',
                              border: '1px solid var(--input, var(--border))',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                            }}
                          />
                        </label>{' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px' }}>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            onClick={v.runCheck}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {'Check only'}
                          </button>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="default"
                            onClick={v.runClaim}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {'Claim for customer'}
                          </button>
                        </div>{' '}
                      </div>{' '}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                          padding: '24px 28px',
                          borderRadius: '28px',
                          background: 'var(--glass-bg, var(--card))',
                          WebkitBackdropFilter: 'var(--glass-blur)',
                          backdropFilter: 'var(--glass-blur)',
                          border: '1px solid var(--glass-border, var(--border))',
                          boxShadow: 'var(--glass-shadow)',
                        }}
                      >
                        {' '}
                        {v.noRes ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '40px 16px',
                                textAlign: 'center',
                                border: '1px dashed var(--border)',
                                borderRadius: '20px',
                              }}
                            >
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'No check run yet'}</span>
                              <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                {'Pick an offer and a customer, then run a check.'}
                              </span>
                            </div>
                          </>
                        ) : null}{' '}
                        {v.hasRes ? (
                          <>
                            {' '}
                            <div
                              role="status"
                              style={$css(
                                `display:flex;align-items:flex-start;gap:12px;padding:14px 18px;border-radius:16px;background:var(--status-${v.res?.tone ?? ''}-bg);color:var(--status-${v.res?.tone ?? ''}-fg);border:1px solid var(--status-${v.res?.tone ?? ''}-border)`,
                              )}
                            >
                              <span style={{ flex: 'none', display: 'flex', marginTop: '2px' }}>
                                <Ext $c={DS.Icon} name={v.res?.icon} />
                              </span>
                              <span
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '2px',
                                }}
                              >
                                <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.res?.title)}</span>
                                <span style={{ fontSize: '13px', lineHeight: '20px' }}>{$t(v.res?.desc)}</span>
                              </span>
                            </div>{' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                background: 'var(--card)',
                              }}
                            >
                              {$for(v, v.res?.checks, 'c', (v) => (
                                <>
                                  <div
                                    style={$css(
                                      `display:flex;align-items:center;gap:12px;padding:12px 16px;border-top:${v.c?.bt ?? ''}`,
                                    )}
                                  >
                                    <span style={$css(`flex:none;display:flex;color:${v.c?.fg ?? ''}`)}>
                                      <Ext $c={DS.Icon} name={v.c?.icon} />
                                    </span>
                                    <span style={{ flex: '1', minWidth: '0', fontSize: '14px' }}>{$t(v.c?.t)}</span>
                                    <span
                                      style={{
                                        flex: 'none',
                                        fontSize: '13px',
                                        color: 'var(--muted-foreground)',
                                        textAlign: 'right',
                                      }}
                                    >
                                      {$t(v.c?.d)}
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>{' '}
                          </>
                        ) : null}{' '}
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.isAudit ? (
                  <>
                    {' '}
                    <div
                      style={{
                        minWidth: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--glass-border, var(--border))',
                        boxShadow: 'var(--glass-shadow)',
                        overflow: 'hidden',
                      }}
                    >
                      {' '}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                        <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>{'Audit log'}</span>
                        <span
                          data-info-tip="Every configuration change an admin made to any offer: who changed it, when, which field and what it changed from and to. Claims and expiries stay in Activity."
                          tabindex="0"
                          role="img"
                          aria-label="About the audit log"
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>{' '}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '10px 12px',
                          padding: '16px 24px',
                        }}
                      >
                        <span
                          style={{
                            order: '2',
                            position: 'relative',
                            display: 'flex',
                            flex: '0 1 200px',
                            minWidth: '160px',
                          }}
                        >
                          <select
                            data-slot="native-select"
                            aria-label="Filter"
                            value={$val(v.tb_oau?.f)}
                            onChange={v.tb_oau?.setF}
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 36px 0 16px',
                              boxSizing: 'border-box',
                              appearance: 'none',
                              WebkitAppearance: 'none',
                              border: '1px solid var(--input, var(--border))',
                              backgroundColor: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                              cursor: 'pointer',
                            }}
                          >
                            {$for(v, v.tb_oau?.opts, 'o', (v) => (
                              <>
                                <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                              </>
                            ))}
                          </select>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              right: '14px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              display: 'flex',
                              color: 'var(--muted-foreground)',
                              pointerEvents: 'none',
                            }}
                          >
                            <Ext $c={DS.Icon} name="chevron-down" />
                          </span>
                        </span>
                        <span style={{ position: 'relative', display: 'flex', flex: '1 1 240px', minWidth: '200px' }}>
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
                            <Ext $c={DS.Icon} name="search" />
                          </span>
                          <input
                            data-slot="input"
                            type="search"
                            value={$val(v.tb_oau?.q)}
                            onChange={v.tb_oau?.setQ}
                            placeholder="Offer, person, field or change"
                            aria-label="Search"
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px 0 42px',
                              boxSizing: 'border-box',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              border: '1px solid var(--input, var(--border))',
                              fontSize: '14px',
                            }}
                          />
                        </span>
                      </div>{' '}
                      <div
                        data-tbl-box=""
                        style={{
                          margin: '0 24px 24px',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          background: 'var(--background)',
                        }}
                      >
                        <div data-slot="table-container" style={{ overflowX: 'auto' }}>
                          <table
                            data-slot="table"
                            style={{ width: '100%', minWidth: '920px', borderCollapse: 'collapse', fontSize: '14px' }}
                          >
                            <thead data-slot="table-header">
                              <tr
                                data-slot="table-row"
                                style={{ textAlign: 'left', color: 'var(--muted-foreground)', fontSize: '12px' }}
                              >
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '10px 12px 10px 24px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'When'}
                                </th>
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '9px 12px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'Person'}
                                </th>
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '9px 12px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'Action'}
                                </th>
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '9px 12px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'Offer'}
                                </th>
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '9px 12px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'Field'}
                                </th>
                                <th
                                  data-slot="table-head"
                                  style={{
                                    padding: '10px 24px 10px 12px',
                                    fontWeight: '500',
                                    borderTop: '1px solid var(--border)',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {'Change'}
                                </th>
                              </tr>
                            </thead>
                            <tbody data-slot="table-body">
                              {$for(v, v.audit, 'a', (v) => (
                                <>
                                  <tr data-slot="table-row" className={$cx(undefined, P1)}>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px 12px 12px 24px',
                                        borderTop: '1px solid var(--border)',
                                        color: 'var(--muted-foreground)',
                                        fontVariantNumeric: 'tabular-nums',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.a?.at)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px',
                                        borderTop: '1px solid var(--border)',
                                        fontSize: '13px',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.a?.who)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px',
                                        borderTop: '1px solid var(--border)',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.a?.act)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'normal',
                                      }}
                                    >
                                      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span>{$t(v.a?.name)}</span>
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.a?.id)}
                                        </span>
                                      </span>
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.a?.field)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px 24px 12px 12px',
                                        borderTop: '1px solid var(--border)',
                                        color: 'var(--muted-foreground)',
                                        whiteSpace: 'normal',
                                      }}
                                    >
                                      {$t(v.a?.change)}
                                    </td>
                                  </tr>
                                </>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {v.tb_oau?.pg?.show ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 24px',
                                borderTop: '1px solid var(--border)',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '13px',
                                  color: 'var(--muted-foreground)',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {$t(v.tb_oau?.pg?.range)}
                              </span>
                              <nav
                                role="navigation"
                                aria-label="Pagination"
                                data-slot="pagination"
                                style={{
                                  display: 'flex',
                                  justifyContent: 'flex-end',
                                  width: 'auto',
                                  margin: '0 0 0 auto',
                                }}
                              >
                                <ul
                                  data-slot="pagination-content"
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: '4px',
                                    margin: '0',
                                    padding: '0',
                                    listStyle: 'none',
                                  }}
                                >
                                  <li data-slot="pagination-item">
                                    <button
                                      type="button"
                                      data-slot="pagination-link"
                                      data-variant="ghost"
                                      onClick={v.tb_oau?.pg?.prev}
                                      disabled={v.tb_oau?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_oau?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P2)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_oau?.pg?.items, 'it', (v) => (
                                    <>
                                      <li data-slot="pagination-item">
                                        {v.it?.isNum ? (
                                          <>
                                            <button
                                              type="button"
                                              data-slot="pagination-link"
                                              aria-current={v.it?.cur}
                                              onClick={v.it?.go}
                                              style={$css(
                                                `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                              )}
                                              className={$cx(undefined, P2)}
                                            >
                                              {$t(v.it?.n)}
                                            </button>
                                          </>
                                        ) : null}
                                        {v.it?.isEll ? (
                                          <>
                                            <span
                                              data-slot="pagination-ellipsis"
                                              aria-hidden="true"
                                              style={{
                                                width: '36px',
                                                height: '36px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {'…'}
                                            </span>
                                          </>
                                        ) : null}
                                      </li>
                                    </>
                                  ))}
                                  <li data-slot="pagination-item">
                                    <button
                                      type="button"
                                      data-slot="pagination-link"
                                      onClick={v.tb_oau?.pg?.next}
                                      disabled={v.tb_oau?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_oau?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P2)}
                                    >
                                      <span>{'Next'}</span>
                                      <Ext $c={DS.Icon} name="chevron-right" />
                                    </button>
                                  </li>
                                </ul>
                              </nav>
                            </div>
                          </>
                        ) : null}
                      </div>{' '}
                      {v.tb_oau?.empty ? (
                        <>
                          <div
                            style={{
                              padding: '28px 24px',
                              textAlign: 'center',
                              fontSize: '14px',
                              color: 'var(--muted-foreground)',
                              borderTop: '1px solid var(--border)',
                            }}
                          >
                            {'Nothing matches this search or filter.'}
                          </div>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.isEv ? (
                  <>
                    {' '}
                    <div
                      style={{
                        minWidth: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--glass-border, var(--border))',
                        boxShadow: 'var(--glass-shadow)',
                        overflow: 'hidden',
                      }}
                      data-oh-ev=""
                    >
                      {' '}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                        <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>{'Activity'}</span>
                        <span
                          data-info-tip="Every offer change and claim in your scope. Other modules (Campaigns, Analytics) receive the same updates."
                          tabindex="0"
                          role="img"
                          aria-label="About activity"
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>{' '}
                      <div
                        data-tbl-box=""
                        style={{
                          margin: '0 24px 24px',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          background: 'var(--background)',
                        }}
                      >
                        <div data-slot="table-container" style={{ width: '100%', overflowX: 'auto' }}>
                          <table data-slot="table" style={{ width: '100%', minWidth: '760px' }}>
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                <th data-slot="table-head">{'When'}</th>
                                <th data-slot="table-head">{'Event'}</th>
                                <th data-slot="table-head">{'Reference'}</th>
                                <th data-slot="table-head">{'Detail'}</th>
                                <th data-slot="table-head">{'By'}</th>
                              </tr>
                            </thead>
                            <tbody data-slot="table-body">
                              {$for(v, v.events, 'e', (v) => (
                                <>
                                  <tr data-slot="table-row">
                                    <td
                                      data-slot="table-cell"
                                      style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                    >
                                      {$t(v.e?.at)}
                                    </td>
                                    <td data-slot="table-cell">
                                      <span
                                        style={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '8px',
                                          fontFamily: 'var(--font-mono)',
                                          fontSize: '13px',
                                          fontWeight: '600',
                                        }}
                                      >
                                        <span
                                          style={$css(
                                            `width:8px;height:8px;border-radius:999px;background:var(--status-${v.e?.tone ?? ''}-dot)`,
                                          )}
                                        />
                                        {$t(v.e?.ev)}
                                      </span>
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}
                                    >
                                      {$t(v.e?.ref)}
                                    </td>
                                    <td data-slot="table-cell">{$t(v.e?.d)}</td>
                                    <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                      {$t(v.e?.by)}
                                    </td>
                                  </tr>
                                </>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}
              </>
            ) : null}
          </div>,
          <Fragment key={1}>
            {v.brd?.show ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  onClick={v.brd?.close}
                  style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
                />
                <div
                  data-inline=""
                  data-slot="dialog-content"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="brd-t"
                  style={{
                    position: 'fixed',
                    zIndex: '71',
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: 'min(680px, calc(100vw - 32px))',
                    maxHeight: 'min(760px, calc(100vh - 32px))',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '28px',
                    background: 'var(--background,#fff)',
                    border: '1px solid var(--border)',
                    color: 'var(--foreground)',
                    boxShadow: 'var(--shadow-lg)',
                    overflow: 'hidden',
                    padding: '0',
                    gap: '0',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '24px 28px 18px',
                      borderBottom: '1px solid var(--border)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '56px',
                        height: '56px',
                        flex: 'none',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#fff',
                        border: '1px solid var(--border)',
                        boxSizing: 'border-box',
                      }}
                    >
                      {v.brd?.hasLogo ? (
                        <>
                          <img
                            src={v.brd?.logo}
                            alt=""
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              padding: '6px',
                              boxSizing: 'border-box',
                            }}
                          />
                        </>
                      ) : null}
                      {v.brd?.noLogo ? (
                        <>
                          <span style={{ fontSize: '18px', fontWeight: '600', color: 'var(--primary)' }}>
                            {$t(v.brd?.ini)}
                          </span>
                        </>
                      ) : null}
                    </span>
                    <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.brd?.merchant)}</span>
                      <span
                        id="brd-t"
                        style={{ fontSize: '22px', lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.02em' }}
                      >
                        {$t(v.brd?.name)}
                      </span>
                      <span style={{ alignSelf: 'flex-start' }}>
                        <span
                          style={$css(
                            `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.brd?.tone ?? ''}-bg);color:var(--status-${v.brd?.tone ?? ''}-fg)`,
                          )}
                        >
                          <span
                            style={$css(
                              `width:6px;height:6px;border-radius:999px;background:var(--status-${v.brd?.tone ?? ''}-dot)`,
                            )}
                          />
                          {$t(v.brd?.st)}
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={v.brd?.close}
                      aria-label="Close"
                      title="Close"
                      data-slot="button"
                      data-variant="ghost"
                      style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="x" />
                    </button>
                  </div>
                  <div
                    style={{
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                      padding: '20px 28px 28px',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))',
                        border: '1px solid var(--border)',
                        borderRadius: '16px',
                        overflow: 'hidden',
                      }}
                    >
                      {$for(v, v.brd?.facts, 'f', (v) => (
                        <>
                          <div
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '2px',
                              padding: '12px 16px',
                              borderRight: '1px solid var(--border)',
                              borderBottom: '1px solid var(--border)',
                              margin: '0 -1px -1px 0',
                            }}
                          >
                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{$t(v.f?.k)}</span>
                            <span
                              style={{
                                fontSize: '15px',
                                lineHeight: '22px',
                                fontWeight: '600',
                                overflowWrap: 'anywhere',
                              }}
                            >
                              {$t(v.f?.v)}
                            </span>
                          </div>
                        </>
                      ))}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <span style={{ fontSize: '16px', fontWeight: '600' }}>{'Locations'}</span>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '10px 12px',
                          marginBottom: '12px',
                        }}
                      >
                        {v.tb_olc?.hasF ? (
                          <>
                            <span
                              style={{
                                order: '2',
                                position: 'relative',
                                display: 'flex',
                                flex: '0 1 200px',
                                minWidth: '160px',
                              }}
                            >
                              <select
                                data-slot="native-select"
                                aria-label="Filter"
                                value={$val(v.tb_olc?.f)}
                                onChange={v.tb_olc?.setF}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 36px 0 16px',
                                  boxSizing: 'border-box',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  border: '1px solid var(--input, var(--border))',
                                  backgroundColor: 'var(--background)',
                                  color: 'var(--foreground)',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.tb_olc?.opts, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                  </>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '14px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </span>
                          </>
                        ) : null}
                        <span style={{ position: 'relative', display: 'flex', flex: '1 1 240px', minWidth: '200px' }}>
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
                            <Ext $c={DS.Icon} name="search" />
                          </span>
                          <input
                            data-slot="input"
                            type="search"
                            value={$val(v.tb_olc?.q)}
                            onChange={v.tb_olc?.setQ}
                            placeholder="Search locations"
                            aria-label="Search"
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px 0 42px',
                              boxSizing: 'border-box',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              border: '1px solid var(--input, var(--border))',
                              fontSize: '14px',
                            }}
                          />
                        </span>
                      </div>
                      <div
                        data-slot="table-container"
                        style={{
                          width: '100%',
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                        }}
                      >
                        <table data-slot="table" style={{ width: '100%', minWidth: '480px' }}>
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head">{'Location'}</th>
                              <th data-slot="table-head">{'City'}</th>
                              <th data-slot="table-head">{'In this offer'}</th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {$for(v, v.brd?.locs, 'l', (v) => (
                              <>
                                <tr data-slot="table-row">
                                  <td data-slot="table-cell">
                                    <span
                                      style={$css(`display:flex;align-items:center;gap:10px;color:${v.l?.fg ?? ''}`)}
                                    >
                                      <span style={{ flex: 'none', display: 'flex', color: 'var(--muted-foreground)' }}>
                                        <Ext $c={DS.Icon} name="map" />
                                      </span>
                                      {$t(v.l?.n)}
                                    </span>
                                  </td>
                                  <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                    {$t(v.l?.city)}
                                  </td>
                                  <td data-slot="table-cell">
                                    <span style={$css(`font-size:13px;font-weight:600;color:${v.l?.sfg ?? ''}`)}>
                                      {$t(v.l?.st)}
                                    </span>
                                  </td>
                                </tr>
                              </>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {v.tb_olc?.pg?.show ? (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '12px',
                              padding: '12px 0 0',
                            }}
                          >
                            <span
                              style={{
                                fontSize: '13px',
                                color: 'var(--muted-foreground)',
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            >
                              {$t(v.tb_olc?.pg?.range)}
                            </span>
                            <nav
                              role="navigation"
                              aria-label="Pagination"
                              data-slot="pagination"
                              style={{
                                display: 'flex',
                                justifyContent: 'flex-end',
                                width: 'auto',
                                margin: '0 0 0 auto',
                              }}
                            >
                              <ul
                                data-slot="pagination-content"
                                style={{
                                  display: 'flex',
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  gap: '4px',
                                  margin: '0',
                                  padding: '0',
                                  listStyle: 'none',
                                }}
                              >
                                <li data-slot="pagination-item">
                                  <button
                                    type="button"
                                    data-slot="pagination-link"
                                    data-variant="ghost"
                                    onClick={v.tb_olc?.pg?.prev}
                                    disabled={v.tb_olc?.pg?.prevDis}
                                    aria-label="Go to previous page"
                                    style={$css(
                                      `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_olc?.pg?.prevOp ?? ''}`,
                                    )}
                                    className={$cx(undefined, P2)}
                                  >
                                    <Ext $c={DS.Icon} name="chevron-left" />
                                    <span>{'Previous'}</span>
                                  </button>
                                </li>
                                {$for(v, v.tb_olc?.pg?.items, 'it', (v) => (
                                  <>
                                    <li data-slot="pagination-item">
                                      {v.it?.isNum ? (
                                        <>
                                          <button
                                            type="button"
                                            data-slot="pagination-link"
                                            aria-current={v.it?.cur}
                                            onClick={v.it?.go}
                                            style={$css(
                                              `min-width:36px;height:36px;padding:0 8px;border-radius:999px;border:1px solid ${v.it?.bd ?? ''};background:${v.it?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;cursor:pointer;box-shadow:${v.it?.sh ?? ''}`,
                                            )}
                                            className={$cx(undefined, P2)}
                                          >
                                            {$t(v.it?.n)}
                                          </button>
                                        </>
                                      ) : null}
                                      {v.it?.isEll ? (
                                        <>
                                          <span
                                            data-slot="pagination-ellipsis"
                                            aria-hidden="true"
                                            style={{
                                              width: '36px',
                                              height: '36px',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {'…'}
                                          </span>
                                        </>
                                      ) : null}
                                    </li>
                                  </>
                                ))}
                                <li data-slot="pagination-item">
                                  <button
                                    type="button"
                                    data-slot="pagination-link"
                                    onClick={v.tb_olc?.pg?.next}
                                    disabled={v.tb_olc?.pg?.nextDis}
                                    aria-label="Go to next page"
                                    style={$css(
                                      `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_olc?.pg?.nextOp ?? ''}`,
                                    )}
                                    className={$cx(undefined, P2)}
                                  >
                                    <span>{'Next'}</span>
                                    <Ext $c={DS.Icon} name="chevron-right" />
                                  </button>
                                </li>
                              </ul>
                            </nav>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </Fragment>,
          <Fragment key={2}>
            {v.ncOpen ? (
              <>
                <OfferCreateV3
                  embed={true}
                  offers={v.ncOffers}
                  cloneId={v.ncClone}
                  editId={v.ncEdit}
                  onClose={v.ncClose}
                  onSubmit={v.ncSubmit}
                />
              </>
            ) : null}
          </Fragment>,
          <Fragment key={3}>
            {v.nOpen ? (
              <>
                <div
                  data-slot="sheet-overlay"
                  onClick={v.closeN}
                  style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
                />
                <aside
                  data-side="right"
                  data-slot="sheet-content"
                  data-ub-drawer="md"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="no-t"
                  style={{
                    position: 'fixed',
                    zIndex: '71',
                    top: '12px',
                    right: '12px',
                    bottom: '12px',
                    width: 'min(720px, calc(100vw - 24px))',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '28px',
                    background: 'var(--background,#FFFFFF)',
                    border: '1px solid var(--border)',
                    color: 'var(--foreground)',
                    boxShadow: 'var(--shadow-lg)',
                    overflow: 'hidden',
                    maxWidth: 'none',
                    height: 'auto',
                    gap: '0',
                    borderLeft: '1px solid var(--border)',
                  }}
                >
                  {' '}
                  <div
                    data-ub-dw-head=""
                    style={{
                      flex: 'none',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      padding: '24px 28px 20px',
                    }}
                  >
                    <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                        <span
                          id="no-t"
                          style={{
                            fontSize: '22px',
                            lineHeight: '30px',
                            fontWeight: '600',
                            letterSpacing: '-0.02em',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {'New offer'}
                        </span>
                        <span
                          data-ub-dw-tip=""
                          data-info-tip="Owned by Techcombank Benefits. It goes live after a second admin approves it."
                          tabindex="0"
                          role="img"
                          aria-label="Owned by Techcombank Benefits. It goes live after a second admin approves it."
                          data-ds="Tooltip"
                          data-ds-props="Side=bottom"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flex: 'none',
                            width: '20px',
                            height: '20px',
                            borderRadius: '999px',
                            color: 'var(--muted-foreground)',
                            cursor: 'help',
                          }}
                        >
                          <Ext $c={DS.Icon} data-ds="icon" name="info" />
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="ghost"
                      aria-label="Close"
                      title="Close"
                      onClick={v.closeN}
                      style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="x" />
                    </button>
                  </div>{' '}
                  <div
                    style={{
                      flex: 'none',
                      width: '100%',
                      overflowX: 'auto',
                      padding: '12px 28px',
                      boxSizing: 'border-box',
                      scrollbarWidth: 'none',
                    }}
                  >
                    <ol
                      data-slot="stepper"
                      data-orientation="horizontal"
                      aria-label="Progress"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '100%',
                        minWidth: 'max-content',
                        margin: '0',
                        padding: '0',
                        listStyle: 'none',
                      }}
                    >
                      {$for(v, v.nSteps, 's', (v) => (
                        <>
                          <li
                            data-slot="stepper-item"
                            data-state={v.s?.state}
                            style={$css(`display:flex;align-items:center;gap:12px;min-width:0;flex:${v.s?.flex ?? ''}`)}
                          >
                            <button
                              type="button"
                              data-slot="stepper-trigger"
                              disabled={v.s?.dis}
                              aria-current={v.s?.cur}
                              onClick={v.s?.go}
                              style={{ flex: 'none', whiteSpace: 'nowrap' }}
                            >
                              <span data-slot="stepper-indicator">
                                {v.s?.done ? (
                                  <>
                                    <Ext $c={DS.Icon} name="check" />
                                  </>
                                ) : null}
                                {v.s?.notDone ? <>{$t(v.s?.n)}</> : null}
                              </span>
                              <span data-slot="stepper-title">{$t(v.s?.label)}</span>
                            </button>
                            {v.s?.hasSep ? (
                              <>
                                <span
                                  data-slot="stepper-separator"
                                  aria-hidden="true"
                                  style={{ flex: '1', minWidth: '24px' }}
                                />
                              </>
                            ) : null}
                          </li>
                        </>
                      ))}
                    </ol>
                  </div>{' '}
                  <div
                    style={{
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                      padding: '20px 28px 28px',
                    }}
                  >
                    {' '}
                    {v.n?.s1 ? (
                      <>
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span
                            id="src-l"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '500',
                            }}
                          >
                            {'Where the offer comes from'}
                            <span
                              data-info-tip="The source never changes who owns the offer."
                              tabindex="0"
                              role="img"
                              aria-label="About the source"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                            >
                              <Ext $c={DS.Icon} name="info" />
                            </span>
                          </span>
                          <div
                            role="radiogroup"
                            aria-labelledby="src-l"
                            style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
                          >
                            {$for(v, v.srcOpts, 'o', (v) => (
                              <>
                                <button
                                  type="button"
                                  role="radio"
                                  aria-checked={v.o?.on}
                                  onClick={v.o?.go}
                                  style={$css(
                                    `display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:16px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};cursor:pointer;text-align:left;color:var(--foreground)`,
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={$css(
                                      `width:18px;height:18px;flex:none;box-sizing:border-box;border-radius:999px;border:1.5px solid ${v.o?.ring ?? ''};display:flex;align-items:center;justify-content:center`,
                                    )}
                                  >
                                    <span
                                      style={$css(
                                        `width:8px;height:8px;border-radius:999px;background:${v.o?.dot ?? ''}`,
                                      )}
                                    />
                                  </span>
                                  <span
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '2px',
                                    }}
                                  >
                                    <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.o?.t)}</span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.o?.d)}
                                    </span>
                                  </span>
                                </button>
                              </>
                            ))}
                          </div>
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.n?.s2 ? (
                      <>
                        {' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '500',
                            }}
                          >
                            {'Language'}
                            <span
                              data-info-tip="Fields marked with a globe are set per language. Tiếng Việt is required; adding another language never creates a new offer."
                              tabindex="0"
                              role="img"
                              aria-label="About languages"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                            >
                              <Ext $c={DS.Icon} name="info" />
                            </span>
                          </span>
                          <span style={{ position: 'relative', display: 'flex' }}>
                            <select
                              data-slot="native-select"
                              value={$val(v.f?.loc)}
                              onChange={v.setLoc}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 36px 0 16px',
                                boxSizing: 'border-box',
                                appearance: 'none',
                                WebkitAppearance: 'none',
                                border: '1px solid var(--input, var(--border))',
                                backgroundColor: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                cursor: 'pointer',
                              }}
                            >
                              {$for(v, v.langOpts, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                </>
                              ))}
                            </select>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                right: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                color: 'var(--muted-foreground)',
                                pointerEvents: 'none',
                              }}
                            >
                              <Ext $c={DS.Icon} name="chevron-down" />
                            </span>
                          </span>
                        </label>{' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                            paddingTop: '8px',
                          }}
                        >
                          <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>
                            {'Merchant & benefit'}
                          </span>
                        </div>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '500',
                            }}
                          >
                            {'Offer title'}
                            <span style={{ color: 'var(--destructive)', marginLeft: '-4px' }}>{'*'}</span>
                            <span
                              aria-hidden="true"
                              title="Set per language"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)' }}
                            >
                              <Ext $c={DS.Icon} name="globe" />
                            </span>
                          </span>
                          <input
                            type="text"
                            value={$val(v.locTitle)}
                            onChange={v.setLocTitle}
                            placeholder="e.g. 20% off Marriott Dining"
                            aria-invalid={v.e?.name?.inv}
                            style={{
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px',
                              boxSizing: 'border-box',
                              border: '1px solid var(--input, var(--border))',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                            }}
                          />
                          {v.e?.name?.has ? (
                            <>
                              <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                {$t(v.e?.name?.t)}
                              </span>
                            </>
                          ) : null}
                        </label>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>
                            {'Merchant'}
                            <span style={{ color: 'var(--destructive)' }}>{'*'}</span>
                          </span>
                          <span style={{ position: 'relative', display: 'flex' }}>
                            <select
                              data-slot="native-select"
                              value={$val(v.f?.merchant)}
                              onChange={v.set?.merchant}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 36px 0 16px',
                                boxSizing: 'border-box',
                                appearance: 'none',
                                WebkitAppearance: 'none',
                                border: '1px solid var(--input, var(--border))',
                                backgroundColor: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                cursor: 'pointer',
                              }}
                            >
                              <option value="">{'Select a merchant'}</option>
                              {$for(v, v.merchants, 'm', (v) => (
                                <>
                                  <option value={$val(v.m)}>{$t(v.m)}</option>
                                </>
                              ))}
                            </select>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                right: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                color: 'var(--muted-foreground)',
                                pointerEvents: 'none',
                              }}
                            >
                              <Ext $c={DS.Icon} name="chevron-down" />
                            </span>
                          </span>
                          {v.e?.merchant?.has ? (
                            <>
                              <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                {$t(v.e?.merchant?.t)}
                              </span>
                            </>
                          ) : null}
                        </label>{' '}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
                          {' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Category'}</span>
                            <span style={{ position: 'relative', display: 'flex' }}>
                              <select
                                data-slot="native-select"
                                value={$val(v.f?.cat)}
                                onChange={v.set?.cat}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 36px 0 16px',
                                  boxSizing: 'border-box',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  border: '1px solid var(--input, var(--border))',
                                  backgroundColor: 'var(--background)',
                                  color: 'var(--foreground)',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.cats, 'c', (v) => (
                                  <>
                                    <option value={$val(v.c)}>{$t(v.c)}</option>
                                  </>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '14px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </span>
                            {v.f?.catAuto ? (
                              <>
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                  <>
                                    {'Filled from '}
                                    {$t(v.f?.merchant)}
                                    {' · you can change it'}
                                  </>
                                </span>
                              </>
                            ) : null}
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Subcategory'}</span>
                            <input
                              type="text"
                              value={$val(v.f?.sub)}
                              onChange={v.set?.sub}
                              placeholder="e.g. Fine dining"
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                              }}
                            />
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Benefit type'}</span>
                            <span style={{ position: 'relative', display: 'flex' }}>
                              <select
                                data-slot="native-select"
                                value={$val(v.f?.btype)}
                                onChange={v.set?.btype}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 36px 0 16px',
                                  boxSizing: 'border-box',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  border: '1px solid var(--input, var(--border))',
                                  backgroundColor: 'var(--background)',
                                  color: 'var(--foreground)',
                                  fontSize: '14px',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.btypes, 'b', (v) => (
                                  <>
                                    <option value={$val(v.b)}>{$t(v.b)}</option>
                                  </>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '14px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </span>
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>
                              {'Benefit value'}
                              <span style={{ color: 'var(--destructive)' }}>{'*'}</span>
                            </span>
                            <input
                              type="text"
                              value={$val(v.f?.value)}
                              onChange={v.set?.value}
                              placeholder={v.valPh}
                              aria-invalid={v.e?.value?.inv}
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                              }}
                            />
                            {v.e?.value?.has ? (
                              <>
                                <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                  {$t(v.e?.value?.t)}
                                </span>
                              </>
                            ) : null}
                          </label>{' '}
                        </div>{' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                            paddingTop: '20px',
                            borderTop: '1px solid var(--border)',
                          }}
                        >
                          <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>{'Terms'}</span>
                        </div>{' '}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}>
                          {' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Minimum spend (₫)'}</span>
                            <input
                              type="text"
                              inputmode="numeric"
                              value={$val(v.f?.min)}
                              onChange={v.set?.min}
                              placeholder="No minimum"
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            />
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Maximum discount (₫)'}</span>
                            <input
                              type="text"
                              inputmode="numeric"
                              value={$val(v.f?.max)}
                              onChange={v.set?.max}
                              placeholder="No cap"
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            />
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>
                              {'Valid from'}
                              <span style={{ color: 'var(--destructive)' }}>{'*'}</span>
                            </span>
                            <input
                              type="date"
                              value={$val(v.f?.from)}
                              onChange={v.set?.from}
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                              }}
                            />
                          </label>{' '}
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>
                              {'Valid to'}
                              <span style={{ color: 'var(--destructive)' }}>{'*'}</span>
                            </span>
                            <input
                              type="date"
                              value={$val(v.f?.to)}
                              onChange={v.set?.to}
                              aria-invalid={v.e?.to?.inv}
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                border: '1px solid var(--input, var(--border))',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                              }}
                            />
                            {v.e?.to?.has ? (
                              <>
                                <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                  {$t(v.e?.to?.t)}
                                </span>
                              </>
                            ) : null}
                          </label>{' '}
                        </div>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'How customers redeem'}</span>
                          <span style={{ position: 'relative', display: 'flex' }}>
                            <select
                              data-slot="native-select"
                              value={$val(v.f?.method)}
                              onChange={v.set?.method}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 36px 0 16px',
                                boxSizing: 'border-box',
                                appearance: 'none',
                                WebkitAppearance: 'none',
                                border: '1px solid var(--input, var(--border))',
                                backgroundColor: 'var(--background)',
                                color: 'var(--foreground)',
                                fontSize: '14px',
                                cursor: 'pointer',
                              }}
                            >
                              {$for(v, v.methods, 'm', (v) => (
                                <>
                                  <option value={$val(v.m)}>{$t(v.m)}</option>
                                </>
                              ))}
                            </select>
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                right: '14px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                color: 'var(--muted-foreground)',
                                pointerEvents: 'none',
                              }}
                            >
                              <Ext $c={DS.Icon} name="chevron-down" />
                            </span>
                          </span>
                        </label>{' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>
                            {'Eligible cards'}
                            <span style={{ color: 'var(--destructive)' }}>{'*'}</span>
                          </span>
                          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                            <div
                              role="button"
                              tabindex="0"
                              aria-haspopup="listbox"
                              aria-expanded={v.tier?.exp}
                              onClick={v.tier?.toggle}
                              style={$css(
                                `display:flex;align-items:center;gap:8px;width:100%;min-height:40px;border-radius:20px;padding:4px 14px 4px 6px;box-sizing:border-box;border:1px solid ${v.tier?.bd ?? ''};background:var(--background);color:var(--foreground);font-size:14px;cursor:pointer`,
                              )}
                            >
                              <span
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'center',
                                  gap: '4px',
                                }}
                              >
                                {v.tier?.none ? (
                                  <>
                                    <span style={{ padding: '0 10px', color: 'var(--muted-foreground)' }}>
                                      {'Select cards'}
                                    </span>
                                  </>
                                ) : null}
                                {$for(v, v.tier?.chips, 'c', (v) => (
                                  <>
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        height: '28px',
                                        padding: '0 4px 0 10px',
                                        borderRadius: '999px',
                                        background: 'color-mix(in oklab, var(--primary) 10%, var(--background))',
                                        color: 'var(--primary)',
                                        fontSize: '13px',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.c?.l)}
                                      <button
                                        type="button"
                                        aria-label={v.c?.aria}
                                        onClick={v.c?.rm}
                                        style={{
                                          width: '20px',
                                          height: '20px',
                                          padding: '0',
                                          border: 'none',
                                          borderRadius: '999px',
                                          background: 'transparent',
                                          color: 'var(--primary)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          cursor: 'pointer',
                                        }}
                                        className={$cx(undefined, P4)}
                                      >
                                        <Ext $c={DS.Icon} name="x" />
                                      </button>
                                    </span>
                                  </>
                                ))}
                              </span>
                              <span
                                aria-hidden="true"
                                style={{ flex: 'none', display: 'flex', color: 'var(--muted-foreground)' }}
                              >
                                <Ext $c={DS.Icon} name="chevron-down" />
                              </span>
                            </div>{' '}
                            {v.tier?.open ? (
                              <>
                                <div onClick={v.tier?.toggle} style={{ position: 'fixed', inset: '0', zIndex: '1' }} />
                                <div
                                  role="listbox"
                                  aria-multiselectable="true"
                                  aria-label="Eligible cards"
                                  style={{
                                    position: 'absolute',
                                    zIndex: '2',
                                    top: 'calc(100% + 6px)',
                                    left: '0',
                                    right: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    padding: '6px',
                                    borderRadius: '16px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--popover, var(--background))',
                                    boxShadow: 'var(--shadow-md)',
                                  }}
                                >
                                  {' '}
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected={v.tier?.allSel}
                                    onClick={v.tier?.all}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '10px',
                                      height: '38px',
                                      padding: '0 10px',
                                      border: 'none',
                                      borderRadius: '10px',
                                      background: 'transparent',
                                      color: 'var(--foreground)',
                                      fontSize: '14px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                      textAlign: 'left',
                                    }}
                                    className={$cx(undefined, P1)}
                                  >
                                    <span
                                      aria-hidden="true"
                                      style={$css(
                                        `flex:none;width:16px;height:16px;box-sizing:border-box;border-radius:4px;border:1px solid ${v.tier?.allBd ?? ''};background:${v.tier?.allBg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--primary-foreground);font-size:11px;line-height:1`,
                                      )}
                                    >
                                      {$t(v.tier?.allMark)}
                                    </span>
                                    {'Select all'}
                                  </button>{' '}
                                  <span style={{ height: '1px', margin: '4px 0', background: 'var(--border)' }} />{' '}
                                  {$for(v, v.tierOpts, 't', (v) => (
                                    <>
                                      <button
                                        type="button"
                                        role="option"
                                        aria-selected={v.t?.on}
                                        onClick={v.t?.go}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          height: '38px',
                                          padding: '0 10px',
                                          border: 'none',
                                          borderRadius: '10px',
                                          background: 'transparent',
                                          color: 'var(--foreground)',
                                          fontSize: '14px',
                                          cursor: 'pointer',
                                          textAlign: 'left',
                                        }}
                                        className={$cx(undefined, P1)}
                                      >
                                        <span
                                          aria-hidden="true"
                                          style={$css(
                                            `flex:none;width:16px;height:16px;box-sizing:border-box;border-radius:4px;border:1px solid ${v.t?.cbd ?? ''};background:${v.t?.cbg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--primary-foreground);font-size:11px;line-height:1`,
                                          )}
                                        >
                                          {$t(v.t?.mark)}
                                        </span>
                                        {$t(v.t?.l)}
                                      </button>
                                    </>
                                  ))}{' '}
                                </div>
                              </>
                            ) : null}
                          </div>
                          {v.e?.tiers?.has ? (
                            <>
                              <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                {$t(v.e?.tiers?.t)}
                              </span>
                            </>
                          ) : null}
                        </div>{' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                            paddingTop: '20px',
                            borderTop: '1px solid var(--border)',
                          }}
                        >
                          <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>{'Content'}</span>
                        </div>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '500',
                            }}
                          >
                            {'Description shown to customers'}
                            <span style={{ color: 'var(--destructive)', marginLeft: '-4px' }}>{'*'}</span>
                            <span
                              aria-hidden="true"
                              title="Set per language"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)' }}
                            >
                              <Ext $c={DS.Icon} name="globe" />
                            </span>
                          </span>
                          <textarea
                            value={$val(v.locDesc)}
                            onChange={v.setLocDesc}
                            rows="4"
                            placeholder="What the customer gets"
                            aria-invalid={v.e?.desc?.inv}
                            style={{
                              borderRadius: '16px',
                              padding: '12px 16px',
                              boxSizing: 'border-box',
                              border: '1px solid var(--input, var(--border))',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                              lineHeight: '20px',
                              resize: 'vertical',
                            }}
                          />
                          {v.e?.desc?.has ? (
                            <>
                              <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                {$t(v.e?.desc?.t)}
                              </span>
                            </>
                          ) : null}
                        </label>{' '}
                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '13px',
                              fontWeight: '500',
                            }}
                          >
                            {'How to redeem'}
                            <span
                              aria-hidden="true"
                              title="Set per language"
                              style={{ display: 'inline-flex', color: 'var(--muted-foreground)' }}
                            >
                              <Ext $c={DS.Icon} name="globe" />
                            </span>
                          </span>
                          <input
                            type="text"
                            value={$val(v.locHow)}
                            onChange={v.setLocHow}
                            placeholder="e.g. Present your eligible card at payment"
                            style={{
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 16px',
                              boxSizing: 'border-box',
                              border: '1px solid var(--input, var(--border))',
                              background: 'var(--background)',
                              color: 'var(--foreground)',
                              fontSize: '14px',
                            }}
                          />
                        </label>{' '}
                      </>
                    ) : null}{' '}
                    {v.n?.s3 ? (
                      <>
                        {' '}
                        <div
                          role="radiogroup"
                          aria-label="Who can use this offer"
                          style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
                        >
                          {$for(v, v.distOpts, 'o', (v) => (
                            <>
                              <button
                                type="button"
                                role="radio"
                                aria-checked={v.o?.on}
                                onClick={v.o?.go}
                                style={$css(
                                  `display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:16px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};cursor:pointer;text-align:left;color:var(--foreground)`,
                                )}
                              >
                                <span
                                  aria-hidden="true"
                                  style={$css(
                                    `width:18px;height:18px;flex:none;box-sizing:border-box;border-radius:999px;border:1.5px solid ${v.o?.ring ?? ''};display:flex;align-items:center;justify-content:center`,
                                  )}
                                >
                                  <span
                                    style={$css(
                                      `width:8px;height:8px;border-radius:999px;background:${v.o?.dot ?? ''}`,
                                    )}
                                  />
                                </span>
                                <span
                                  style={{
                                    flex: '1',
                                    minWidth: '0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                  }}
                                >
                                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.o?.t)}</span>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.o?.d)}
                                  </span>
                                </span>
                              </button>
                            </>
                          ))}
                        </div>{' '}
                      </>
                    ) : null}{' '}
                    {v.n?.s4 ? (
                      <>
                        {' '}
                        <div
                          style={{
                            flex: 'none',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                          }}
                        >
                          {$for(v, v.review, 'x', (v) => (
                            <>
                              <div
                                style={$css(
                                  `min-width:0;display:flex;flex-direction:column;gap:2px;padding:12px 16px;border-top:1px solid var(--border);margin-top:-1px;border-left:${v.x?.bl ?? ''}`,
                                )}
                              >
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{$t(v.x?.k)}</span>
                                <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.x?.v)}</span>
                              </div>
                            </>
                          ))}
                        </div>{' '}
                        <div
                          role="note"
                          style={{
                            flex: 'none',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '12px 16px',
                            borderRadius: '16px',
                            background: 'var(--status-warning-bg)',
                            color: 'var(--status-warning-fg)',
                            border: '1px solid var(--status-warning-border)',
                            fontSize: '14px',
                            lineHeight: '20px',
                          }}
                        >
                          <span style={{ flex: 'none', display: 'flex', marginTop: '2px' }}>
                            <Ext $c={DS.Icon} name="clock" />
                          </span>
                          <span>
                            {'The offer waits in '}
                            <strong style={{ fontWeight: '600' }}>{'Pending approval'}</strong>
                            {' until another admin approves it. You cannot approve your own offer.'}
                          </span>
                        </div>{' '}
                      </>
                    ) : null}{' '}
                  </div>{' '}
                  <div
                    data-ub-dw-foot=""
                    style={{
                      flex: 'none',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '8px',
                      padding: '16px 28px',
                      boxShadow: '0 -10px 24px -14px rgba(15,23,42,.22)',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="outline"
                      onClick={v.nBack}
                      style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                    >
                      {$t(v.nBackLabel)}
                    </button>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="default"
                      onClick={v.nNext}
                      style={{ height: '40px', borderRadius: '999px', padding: '0 18px', gap: '6px' }}
                    >
                      {$t(v.nNextLabel)}
                    </button>
                  </div>
                </aside>
              </>
            ) : null}
          </Fragment>,
          <Fragment key={4}>
            {v.hasToast ? (
              <>
                <div
                  role="status"
                  style={{
                    position: 'fixed',
                    left: '50%',
                    bottom: '24px',
                    transform: 'translateX(-50%)',
                    zIndex: '90',
                    maxWidth: 'calc(100% - 32px)',
                    padding: '12px 20px',
                    borderRadius: '16px',
                    background: 'var(--foreground)',
                    color: 'var(--background)',
                    fontSize: '14px',
                    lineHeight: '20px',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  {$t(v.toast)}
                </div>
              </>
            ) : null}
          </Fragment>,
        ]}
      </Ext>
    </>
  );
}
