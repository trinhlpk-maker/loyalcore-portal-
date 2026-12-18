// Generated from merchants-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import OfferHubV3 from '../offer-hub-v3/index.js';
import RewardsCollectionsV3 from '../rewards-collections-v3/index.js';
import head1 from './head-1.css?raw';
import head2 from './head-2.css?raw';
import head3 from './head-3.css?raw';
import head4 from './head-4.css?raw';
import head5 from './head-5.css?raw';

const HEAD = [
  { tag: 'TITLE', i: 0, attrs: {}, text: 'Merchant Management' },
  { tag: 'STYLE', i: 1, attrs: {}, text: head1 },
  { tag: 'STYLE', i: 2, attrs: {}, text: head2 },
  { tag: 'STYLE', i: 3, attrs: { 'data-ub-lg': '' }, text: head3 },
  { tag: 'STYLE', i: 4, attrs: { 'data-ub-bento': '' }, text: head4 },
  { tag: 'STYLE', i: 5, attrs: { 'data-ub-dw-kit': '' }, text: head5 },
];
const P0 = $pseudo('hover', 'background:var(--accent, var(--muted))');
const P1 = $pseudo('hover', 'background:var(--muted)');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function MerchantsV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext
        $c={$g(v.shellName)}
        view="admin"
        active="merchants"
        tabs={v.shellTabs}
        dark={v.dark}
        onToggleDark={v.toggleDark}
      >
        {[
          <div
            key={0}
            data-screen-label="Merchant Management"
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {' '}
            {v.showCrumbs ? (
              <>
                <nav aria-label="Breadcrumb" style={{ flex: 'none' }}>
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
                    {$for(v, v.crumbs, 'c', (v) => (
                      <>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                          {v.c?.sep ? (
                            <>
                              <span aria-hidden="true" style={{ display: 'flex' }}>
                                <Ext $c={DS.Icon} name="chevron-right" />
                              </span>
                            </>
                          ) : null}
                          {v.c?.isA ? (
                            <>
                              <a
                                href={v.c?.href}
                                style={{
                                  color: 'var(--muted-foreground)',
                                  textDecoration: 'none',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {$t(v.c?.t)}
                              </a>
                            </>
                          ) : null}
                          {v.c?.isBtn ? (
                            <>
                              <button
                                type="button"
                                onClick={v.c?.go}
                                title={v.c?.t}
                                style={{
                                  padding: '0',
                                  border: 'none',
                                  background: 'transparent',
                                  font: 'inherit',
                                  color: 'var(--muted-foreground)',
                                  cursor: 'pointer',
                                  whiteSpace: 'nowrap',
                                  maxWidth: '240px',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                              >
                                {$t(v.c?.t)}
                              </button>
                            </>
                          ) : null}
                          {v.c?.isCur ? (
                            <>
                              <span
                                aria-current="page"
                                title={v.c?.t}
                                style={{
                                  fontWeight: '500',
                                  color: 'var(--foreground)',
                                  whiteSpace: 'nowrap',
                                  maxWidth: '240px',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                              >
                                {$t(v.c?.t)}
                              </span>
                            </>
                          ) : null}
                        </li>
                      </>
                    ))}
                  </ol>
                </nav>
              </>
            ) : null}
            {v.isList ? (
              <>
                {' '}
                <section
                  aria-label="Merchant Management"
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
                        {'Merchant Management'}
                      </h1>{' '}
                      <span style={{ fontSize: '17px', lineHeight: '26px', fontWeight: '500', color: '#fff' }}>
                        {$t(v.listSub)}
                      </span>{' '}
                    </div>{' '}
                    <div style={{ flex: 'none', display: 'flex', alignItems: 'center' }}>
                      {' '}
                      {v.canMng ? (
                        <>
                          <button
                            type="button"
                            onClick={v.openNewM}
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
                            {'Create merchant'}
                          </button>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                  </div>{' '}
                </section>{' '}
                {v.bt?.on ? (
                  <>
                    <div style={{ containerType: 'inline-size' }}>
                      <div
                        data-ub-bento=""
                        data-bc-skin={v.bt?.skin}
                        data-ds-new="Metric · Bento + Source card skin (16/12/2026)"
                        style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gridAutoRows: 'minmax(118px,auto)' }}
                      >
                        <div
                          className="ub-bc ub-lg"
                          data-bc-hero=""
                          style={$css(
                            `--bc-blob:${v.bt?.a?.lg?.blob ?? ''};--bc-blob2:${v.bt?.a?.lg?.blob2 ?? ''};grid-column:1;grid-row:1/span 2`,
                          )}
                        >
                          <span aria-hidden="true" className="ub-bc-b2" />
                          <span aria-hidden="true" data-sc-pat="" />
                          <span
                            aria-hidden="true"
                            data-sc-art=""
                            style={$css(`-webkit-mask:${v.bt?.a?.lg?.mask ?? ''};mask:${v.bt?.a?.lg?.mask ?? ''}`)}
                          />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}>
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span
                                style={{
                                  fontSize: '40px',
                                  lineHeight: '46px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.03em',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {$t(v.bt?.a?.mc?.value)}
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
                                {$t(v.bt?.a?.mc?.label)}
                              </span>
                            </div>
                            {v.bt?.a?.lg?.hasIc ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  data-bc-ic=""
                                  style={$css(
                                    `flex:none;display:block;width:36px;height:36px;background:${v.bt?.a?.lg?.chip ?? ''};-webkit-mask:${v.bt?.a?.lg?.mask ?? ''};mask:${v.bt?.a?.lg?.mask ?? ''};filter:drop-shadow(0 3px 6px ${v.bt?.a?.lg?.sh ?? ''})`,
                                  )}
                                />
                              </>
                            ) : null}
                          </div>
                          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0' }}>
                            {$for(v, v.bt?.cats, 'c', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    minWidth: '0',
                                    padding: '9px 0',
                                    borderTop: '1px solid color-mix(in oklab, var(--border) 70%, transparent)',
                                  }}
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      gap: '8px',
                                      fontSize: '13.5px',
                                      lineHeight: '18px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        minWidth: '0',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        color: 'var(--foreground)',
                                        opacity: '.8',
                                      }}
                                    >
                                      {$t(v.c?.c)}
                                    </span>
                                    <span style={{ fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>
                                      {$t(v.c?.n)}
                                    </span>
                                  </div>
                                </div>
                              </>
                            ))}
                          </div>
                        </div>
                        <div
                          className="ub-bc ub-lg"
                          style={$css(
                            `--bc-blob:${v.bt?.b?.lg?.blob ?? ''};--bc-blob2:${v.bt?.b?.lg?.blob2 ?? ''};grid-column:2/span 2;grid-row:1;justify-content:center`,
                          )}
                        >
                          <span aria-hidden="true" className="ub-bc-b2" />
                          <span aria-hidden="true" data-sc-pat="" />
                          <span
                            aria-hidden="true"
                            data-sc-art=""
                            style={$css(`-webkit-mask:${v.bt?.b?.lg?.mask ?? ''};mask:${v.bt?.b?.lg?.mask ?? ''}`)}
                          />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}>
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span
                                style={{
                                  fontSize: '40px',
                                  lineHeight: '46px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.03em',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {$t(v.bt?.b?.mc?.value)}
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
                                {$t(v.bt?.b?.mc?.label)}
                              </span>
                            </div>
                            {v.bt?.b?.lg?.hasIc ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  data-bc-ic=""
                                  style={$css(
                                    `flex:none;display:block;width:36px;height:36px;background:${v.bt?.b?.lg?.chip ?? ''};-webkit-mask:${v.bt?.b?.lg?.mask ?? ''};mask:${v.bt?.b?.lg?.mask ?? ''};filter:drop-shadow(0 3px 6px ${v.bt?.b?.lg?.sh ?? ''})`,
                                  )}
                                />
                              </>
                            ) : null}
                          </div>
                        </div>
                        <div
                          className="ub-bc ub-lg"
                          style={$css(
                            `--bc-blob:${v.bt?.c?.lg?.blob ?? ''};--bc-blob2:${v.bt?.c?.lg?.blob2 ?? ''};grid-column:2;grid-row:2;justify-content:center`,
                          )}
                        >
                          <span aria-hidden="true" className="ub-bc-b2" />
                          <span aria-hidden="true" data-sc-pat="" />
                          <span
                            aria-hidden="true"
                            data-sc-art=""
                            style={$css(`-webkit-mask:${v.bt?.c?.lg?.mask ?? ''};mask:${v.bt?.c?.lg?.mask ?? ''}`)}
                          />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}>
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span
                                style={{
                                  fontSize: '34px',
                                  lineHeight: '40px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.03em',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {$t(v.bt?.c?.mc?.value)}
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
                                {$t(v.bt?.c?.mc?.label)}
                              </span>
                            </div>
                            {v.bt?.c?.lg?.hasIc ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  data-bc-ic=""
                                  style={$css(
                                    `flex:none;display:block;width:36px;height:36px;background:${v.bt?.c?.lg?.chip ?? ''};-webkit-mask:${v.bt?.c?.lg?.mask ?? ''};mask:${v.bt?.c?.lg?.mask ?? ''};filter:drop-shadow(0 3px 6px ${v.bt?.c?.lg?.sh ?? ''})`,
                                  )}
                                />
                              </>
                            ) : null}
                          </div>
                        </div>
                        <div
                          className="ub-bc ub-lg"
                          style={$css(
                            `--bc-blob:${v.bt?.d?.lg?.blob ?? ''};--bc-blob2:${v.bt?.d?.lg?.blob2 ?? ''};grid-column:3;grid-row:2;justify-content:center`,
                          )}
                        >
                          <span aria-hidden="true" className="ub-bc-b2" />
                          <span aria-hidden="true" data-sc-pat="" />
                          <span
                            aria-hidden="true"
                            data-sc-art=""
                            style={$css(`-webkit-mask:${v.bt?.d?.lg?.mask ?? ''};mask:${v.bt?.d?.lg?.mask ?? ''}`)}
                          />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}>
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span
                                style={{
                                  fontSize: '34px',
                                  lineHeight: '40px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.03em',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {$t(v.bt?.d?.mc?.value)}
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
                                {$t(v.bt?.d?.mc?.label)}
                              </span>
                            </div>
                            {v.bt?.d?.lg?.hasIc ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  data-bc-ic=""
                                  style={$css(
                                    `flex:none;display:block;width:36px;height:36px;background:${v.bt?.d?.lg?.chip ?? ''};-webkit-mask:${v.bt?.d?.lg?.mask ?? ''};mask:${v.bt?.d?.lg?.mask ?? ''};filter:drop-shadow(0 3px 6px ${v.bt?.d?.lg?.sh ?? ''})`,
                                  )}
                                />
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                <div
                  data-ub-metrics=""
                  style={$css(
                    `display:${v.btGrid ?? ''};grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px`,
                  )}
                >
                  {' '}
                  {$for(v, v.kpis, 'k', (v) => (
                    <>
                      {v.k?.lg?.on ? (
                        <>
                          <div
                            className="ub-lg"
                            data-ds-new="Metric card · Liquid glass (16/12/2026)"
                            style={{
                              position: 'relative',
                              isolation: 'isolate',
                              minWidth: '0',
                              overflow: 'hidden',
                              borderRadius: '28px',
                              padding: '20px 22px',
                              boxSizing: 'border-box',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '14px',
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={$css(
                                `position:absolute;z-index:-3;right:-30px;bottom:-40px;width:150px;height:150px;border-radius:50%;background:${v.k?.lg?.blob ?? ''};filter:blur(30px);opacity:.55`,
                              )}
                            />
                            <span
                              aria-hidden="true"
                              style={$css(
                                `position:absolute;z-index:-3;left:-40px;top:-50px;width:120px;height:120px;border-radius:50%;background:${v.k?.lg?.blob2 ?? ''};filter:blur(34px);opacity:.35`,
                              )}
                            />
                            <span
                              aria-hidden="true"
                              className="ub-lg-glass"
                              style={{ position: 'absolute', inset: '0', zIndex: '-2', borderRadius: 'inherit' }}
                            />
                            {v.k?.lg?.pat ? (
                              <>
                                <span
                                  aria-hidden="true"
                                  data-ds-new="Metric card · Pattern nền (16/12/2026)"
                                  style={{
                                    position: 'absolute',
                                    inset: '0',
                                    zIndex: '-1',
                                    borderRadius: 'inherit',
                                    overflow: 'hidden',
                                    pointerEvents: 'none',
                                    WebkitMaskImage: 'linear-gradient(105deg,transparent 28%,#000 92%)',
                                    maskImage: 'linear-gradient(105deg,transparent 28%,#000 92%)',
                                  }}
                                >
                                  <span
                                    style={$css(
                                      `position:absolute;right:-60px;top:-70px;width:320px;height:260px;transform:rotate(-12deg);background:${v.k?.lg?.pc ?? ''};opacity:var(--pt-o,.3);-webkit-mask:${v.k?.lg?.pm ?? ''};mask:${v.k?.lg?.pm ?? ''}`,
                                    )}
                                  />
                                </span>
                              </>
                            ) : null}
                            <span
                              aria-hidden="true"
                              style={{
                                position: 'absolute',
                                inset: '0',
                                zIndex: '-1',
                                borderRadius: 'inherit',
                                background:
                                  'radial-gradient(120% 70% at 0% 0%, var(--lg-hl) 0%, rgba(255,255,255,0) 55%)',
                                pointerEvents: 'none',
                              }}
                            />
                            <div
                              data-ds-new="Layout số trên, nhãn dưới, icon phải (16/12/2026)"
                              style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}
                            >
                              <div
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '4px',
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '0' }}>
                                  <span
                                    style={$css(
                                      `font-size:34px;line-height:40px;font-weight:600;letter-spacing:-0.03em;font-variant-numeric:tabular-nums;white-space:nowrap;color:${v.k?.mc?.vc ?? ''}`,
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
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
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
                                  {v.k?.mc?.hasTip ? (
                                    <>
                                      <span
                                        role="img"
                                        tabindex="0"
                                        aria-label={v.k?.mc?.tip}
                                        title={v.k?.mc?.tip}
                                        style={{
                                          flex: 'none',
                                          display: 'inline-flex',
                                          color: 'var(--muted-foreground)',
                                          cursor: 'help',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="info" />
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                              </div>
                              <div style={{ flex: 'none', display: 'flex' }}>
                                {v.k?.lg?.hasIc ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      data-ds-new="Icon filled gradient (16/12/2026)"
                                      style={$css(
                                        `flex:none;display:block;width:36px;height:36px;background:${v.k?.lg?.chip ?? ''};-webkit-mask:${v.k?.lg?.mask ?? ''};mask:${v.k?.lg?.mask ?? ''};filter:drop-shadow(0 3px 6px ${v.k?.lg?.sh ?? ''})`,
                                      )}
                                    />
                                  </>
                                ) : null}
                                {v.k?.lg?.noIc ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={$css(`flex:none;display:flex;color:${v.k?.lg?.glow ?? ''}`)}
                                    >
                                      <Ext $c={DS.Icon} name={v.k?.mc?.icon} />
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </>
                      ) : null}
                      {v.k?.lg?.off ? (
                        <>
                          <div
                            style={$css(
                              `min-width:0;display:flex;flex-direction:column;gap:10px;padding:20px 22px;box-sizing:border-box;border-radius:28px;background:var(--glass-bg, var(--card));-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);border:1px solid ${v.k?.mc?.bd ?? ''};box-shadow:var(--glass-shadow, none)`,
                            )}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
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
                                {v.k?.mc?.phH ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        display: 'block',
                                        width: '16px',
                                        height: '16px',
                                        backgroundColor: 'currentColor',
                                        WebkitMask:
                                          "url('assets/icons/phosphor/handshake.svg') center/contain no-repeat",
                                        mask: "url('assets/icons/phosphor/handshake.svg') center/contain no-repeat",
                                      }}
                                    />
                                  </>
                                ) : null}
                                {v.k?.mc?.phS ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        display: 'block',
                                        width: '16px',
                                        height: '16px',
                                        backgroundColor: 'currentColor',
                                        WebkitMask:
                                          "url('assets/icons/phosphor/storefront.svg') center/contain no-repeat",
                                        mask: "url('assets/icons/phosphor/storefront.svg') center/contain no-repeat",
                                      }}
                                    />
                                  </>
                                ) : null}
                                {v.k?.mc?.phT ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        display: 'block',
                                        width: '16px',
                                        height: '16px',
                                        backgroundColor: 'currentColor',
                                        WebkitMask: "url('assets/icons/phosphor/ticket.svg') center/contain no-repeat",
                                        mask: "url('assets/icons/phosphor/ticket.svg') center/contain no-repeat",
                                      }}
                                    />
                                  </>
                                ) : null}
                                {v.k?.mc?.notPh ? (
                                  <>
                                    <Ext $c={DS.Icon} name={v.k?.mc?.icon} />
                                  </>
                                ) : null}
                              </span>
                              <span
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  fontSize: '14px',
                                  lineHeight: '20px',
                                  fontWeight: '500',
                                }}
                              >
                                {$t(v.k?.mc?.label)}
                              </span>
                              {v.k?.mc?.hasTip ? (
                                <>
                                  <span
                                    role="img"
                                    tabindex="0"
                                    aria-label={v.k?.mc?.tip}
                                    title={v.k?.mc?.tip}
                                    style={{
                                      flex: 'none',
                                      display: 'inline-flex',
                                      color: 'var(--muted-foreground)',
                                      cursor: 'help',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="info" />
                                  </span>
                                </>
                              ) : null}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                              <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '0' }}>
                                <span
                                  style={$css(
                                    `font-size:30px;line-height:38px;font-weight:600;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;white-space:nowrap;color:${v.k?.mc?.vc ?? ''}`,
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
                              {v.k?.mc?.hasSub ? (
                                <>
                                  <span
                                    style={{ fontSize: '12px', lineHeight: '17px', color: 'var(--muted-foreground)' }}
                                  >
                                    <span style={$css(`font-weight:600;color:${v.k?.mc?.leadC ?? ''}`)}>
                                      {$t(v.k?.mc?.lead)}
                                    </span>
                                    {$t(v.k?.mc?.sub)}
                                  </span>
                                </>
                              ) : null}
                            </div>
                          </div>
                        </>
                      ) : null}
                    </>
                  ))}{' '}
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
                  <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>{$t(v.listTitle)}</span>{' '}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                    {' '}
                    <label style={{ position: 'relative', flex: '1 1 280px', minWidth: '200px', display: 'flex' }}>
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
                        placeholder={v.listPh}
                        aria-label={v.listAria}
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
                    </label>{' '}
                    {v.mNotS3 ? (
                      <>
                        <span style={{ position: 'relative', display: 'flex', flex: '0 1 190px', minWidth: '150px' }}>
                          <select
                            data-slot="native-select"
                            aria-label="Status"
                            value={$val(v.fSt)}
                            onChange={v.setSt}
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
                            {$for(v, v.stOpts, 'o', (v) => (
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
                    ) : null}{' '}
                    {v.mNotS3 ? (
                      <>
                        <span
                          style={{
                            marginLeft: 'auto',
                            fontSize: '13px',
                            color: 'var(--muted-foreground)',
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {$t(v.countText)}
                        </span>
                      </>
                    ) : null}{' '}
                  </div>{' '}
                  {v.loading ? (
                    <>
                      <div
                        role="status"
                        aria-busy="true"
                        aria-label={v.listLoad}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                          overflow: 'hidden',
                        }}
                      >
                        {$for(v, v.skel, 'k', (v) => (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '16px 20px',
                                borderTop: '1px solid var(--border)',
                              }}
                            >
                              <span
                                style={{
                                  flex: 'none',
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '12px',
                                  background: 'var(--muted)',
                                  animation: 'ub-skel 1.2s ease-in-out infinite',
                                }}
                              />
                              <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <span
                                  style={{
                                    height: '12px',
                                    width: '32%',
                                    borderRadius: '999px',
                                    background: 'var(--muted)',
                                    animation: 'ub-skel 1.2s ease-in-out infinite',
                                  }}
                                />
                                <span
                                  style={{
                                    height: '10px',
                                    width: '18%',
                                    borderRadius: '999px',
                                    background: 'var(--muted)',
                                    animation: 'ub-skel 1.2s ease-in-out infinite',
                                  }}
                                />
                              </span>
                              <span
                                style={{
                                  flex: 'none',
                                  height: '12px',
                                  width: '96px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                  animation: 'ub-skel 1.2s ease-in-out infinite',
                                }}
                              />
                            </div>
                          </>
                        ))}
                      </div>
                      <style>
                        {
                          '@keyframes ub-skel{0%,100%{opacity:1}50%{opacity:.45}}@media (prefers-reduced-motion:reduce){[aria-busy=true] *{animation:none!important}}'
                        }
                      </style>
                    </>
                  ) : null}{' '}
                  <div
                    data-slot="table-container"
                    style={$css(
                      `display:${v.tblD ?? ''};width:100%;overflow-x:auto;border:1px solid var(--border);border-radius:16px;background:var(--background)`,
                    )}
                  >
                    <table data-slot="table" style={{ width: '100%', minWidth: '1040px' }}>
                      <thead data-slot="table-header">
                        <tr data-slot="table-row">
                          <th data-slot="table-head" style={{ width: '28%' }}>
                            {$t(v.lh0)}
                          </th>
                          <th data-slot="table-head">{$t(v.lh1)}</th>
                          <th data-slot="table-head" style={{ textAlign: 'right' }}>
                            {$t(v.lh2)}
                          </th>
                          <th data-slot="table-head" style={{ textAlign: 'right' }}>
                            {'Active offers'}
                          </th>
                          <th data-slot="table-head" style={{ textAlign: 'right' }}>
                            {'Active rewards'}
                          </th>
                          <th data-slot="table-head">{'Status'}</th>
                          {v.mNotS3 ? (
                            <>
                              <th data-slot="table-head">{'Created'}</th>
                            </>
                          ) : null}
                          <th data-slot="table-head" style={{ width: '1%' }}>
                            <span
                              style={{
                                position: 'absolute',
                                width: '1px',
                                height: '1px',
                                overflow: 'hidden',
                                clip: 'rect(0 0 0 0)',
                              }}
                            >
                              {'Open'}
                            </span>
                          </th>
                        </tr>
                      </thead>
                      <tbody data-slot="table-body">
                        {' '}
                        {$for(v, v.rows, 'r', (v) => (
                          <>
                            <tr
                              data-slot="table-row"
                              className="mm-row"
                              tabindex="0"
                              aria-label={v.r?.aria}
                              title="View merchant"
                              onClick={v.r?.open}
                              onKeyDown={v.r?.key}
                              style={{ cursor: 'pointer' }}
                            >
                              {' '}
                              <td data-slot="table-cell">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '0' }}>
                                  {v.r?.hasLogo ? (
                                    <>
                                      <img
                                        src={v.r?.logo}
                                        alt=""
                                        style={{
                                          width: '40px',
                                          height: '40px',
                                          flex: 'none',
                                          borderRadius: '12px',
                                          objectFit: 'contain',
                                          background: '#fff',
                                          border: '1px solid var(--border)',
                                        }}
                                      />
                                    </>
                                  ) : null}
                                  {v.r?.noLogo ? (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          width: '40px',
                                          height: '40px',
                                          flex: 'none',
                                          borderRadius: '12px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          fontSize: '14px',
                                          fontWeight: '600',
                                          background: 'color-mix(in oklab, var(--primary) 12%, var(--card))',
                                          color: 'var(--primary)',
                                        }}
                                      >
                                        {$t(v.r?.ini)}
                                      </span>
                                    </>
                                  ) : null}
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                    <span
                                      title={v.r?.name}
                                      style={{
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        maxWidth: '260px',
                                      }}
                                    >
                                      {$t(v.r?.name)}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: '12px',
                                        color: 'var(--muted-foreground)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      <span style={{ fontFamily: 'var(--font-mono)' }}>{$t(v.r?.code)}</span>
                                      <>
                                        {' · '}
                                        {$t(v.r?.id)}
                                      </>
                                    </span>
                                  </div>
                                </div>
                              </td>{' '}
                              <td data-slot="table-cell">
                                <div
                                  style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxWidth: '240px' }}
                                >
                                  <span
                                    style={{ fontSize: '14px', fontWeight: '500', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.r?.brandsN)}
                                  </span>
                                  {v.r?.hasBT ? (
                                    <>
                                      <span
                                        title={v.r?.brandsT}
                                        style={{
                                          fontSize: '12px',
                                          color: 'var(--muted-foreground)',
                                          overflow: 'hidden',
                                          textOverflow: 'ellipsis',
                                          whiteSpace: 'nowrap',
                                        }}
                                      >
                                        {$t(v.r?.brandsT)}
                                      </span>
                                    </>
                                  ) : null}
                                </div>
                              </td>{' '}
                              <td
                                data-slot="table-cell"
                                style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                              >
                                {$t(v.r?.locs)}
                              </td>{' '}
                              <td
                                data-slot="table-cell"
                                style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                              >
                                {$t(v.r?.offers)}
                              </td>{' '}
                              <td
                                data-slot="table-cell"
                                style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                              >
                                {$t(v.r?.rewards)}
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
                              {v.mNotS3 ? (
                                <>
                                  <td
                                    data-slot="table-cell"
                                    style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--muted-foreground)' }}
                                  >
                                    {$t(v.r?.created)}
                                  </td>
                                </>
                              ) : null}{' '}
                              <td data-slot="table-cell">
                                <span aria-hidden="true" style={{ display: 'flex', color: 'var(--muted-foreground)' }}>
                                  <Ext $c={DS.Icon} name="chevron-right" />
                                </span>
                              </td>{' '}
                            </tr>
                          </>
                        ))}{' '}
                      </tbody>
                    </table>
                    {v.tb_mrl?.pg?.show ? (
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
                            {$t(v.tb_mrl?.pg?.range)}
                          </span>
                          <nav
                            role="navigation"
                            aria-label="Pagination"
                            data-slot="pagination"
                            style={{ display: 'flex', justifyContent: 'flex-end', width: 'auto', margin: '0 0 0 auto' }}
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
                                  onClick={v.tb_mrl?.pg?.prev}
                                  disabled={v.tb_mrl?.pg?.prevDis}
                                  aria-label="Go to previous page"
                                  style={$css(
                                    `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_mrl?.pg?.prevOp ?? ''}`,
                                  )}
                                  className={$cx(undefined, P0)}
                                >
                                  <Ext $c={DS.Icon} name="chevron-left" />
                                  <span>{'Previous'}</span>
                                </button>
                              </li>
                              {$for(v, v.tb_mrl?.pg?.items, 'it', (v) => (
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
                                          className={$cx(undefined, P0)}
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
                                  onClick={v.tb_mrl?.pg?.next}
                                  disabled={v.tb_mrl?.pg?.nextDis}
                                  aria-label="Go to next page"
                                  style={$css(
                                    `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_mrl?.pg?.nextOp ?? ''}`,
                                  )}
                                  className={$cx(undefined, P0)}
                                >
                                  <span>{'Next'}</span>
                                  <Ext $c={DS.Icon} name="chevron-right" />
                                </button>
                              </li>
                            </ul>
                          </nav>
                        </div>
                      </>
                    ) : null}{' '}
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
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.emptyT)}</span>
                          {v.hasFilter ? (
                            <>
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
                            </>
                          ) : null}
                          {v.noFilter ? (
                            <>
                              {v.canMng ? (
                                <>
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="default"
                                    data-size="sm"
                                    onClick={v.openNewM}
                                    style={{ borderRadius: '999px' }}
                                  >
                                    {'Create merchant'}
                                  </button>
                                </>
                              ) : null}
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                  </div>{' '}
                </div>
              </>
            ) : null}
            {v.isMerchant ? (
              <>
                {' '}
                {v.hdrNotch ? (
                  <>
                    <section
                      aria-label={v.m?.name}
                      style={{ position: 'relative', flex: 'none', padding: '84px 32px 0' }}
                    >
                      <div style={{ position: 'relative' }}>
                        <div
                          style={$css(
                            `position:relative;display:flex;flex-direction:column;align-items:center;gap:20px;padding:${v.heroPad ?? ''};border-radius:32px;background-color:#3b1a6b;background-image:${v.m?.heroBg ?? ''};background-size:cover;background-position:center;color:#fff;-webkit-mask:radial-gradient(circle 90px at 50% 0, transparent 89.5px, #000 90.5px);mask:radial-gradient(circle 90px at 50% 0, transparent 89.5px, #000 90.5px);box-shadow:var(--glass-shadow, 0 12px 40px -14px rgba(76,29,149,.22))`,
                          )}
                        >
                          <div
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: '0',
                              borderRadius: '32px',
                              background: 'linear-gradient(180deg, rgba(20,6,40,.15) 0%, rgba(20,6,40,.55) 100%)',
                              pointerEvents: 'none',
                            }}
                          />
                          <div
                            style={$css(
                              `position:absolute;left:24px;right:24px;top:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:${v.topJ ?? ''};gap:8px;pointer-events:none`,
                            )}
                          >
                            {v.mS3 ? (
                              <>
                                <button
                                  type="button"
                                  aria-label={v.backAria}
                                  onClick={v.goBack}
                                  style={{
                                    pointerEvents: 'auto',
                                    height: '40px',
                                    padding: '0 16px',
                                    borderRadius: '999px',
                                    border: '1px solid rgba(255,255,255,.45)',
                                    background: 'rgba(255,255,255,.12)',
                                    color: '#fff',
                                    font: 'inherit',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="arrow-left" />
                                  {'Back'}
                                </button>
                              </>
                            ) : null}
                            <span
                              style={{
                                pointerEvents: 'auto',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                height: '40px',
                                padding: '0 16px',
                                borderRadius: '999px',
                                background: 'rgba(255,255,255,.95)',
                                color: '#1a1a1a',
                                fontSize: '14px',
                                fontWeight: '500',
                                boxShadow: 'var(--shadow-sm)',
                              }}
                            >
                              {v.mNotS3 ? (
                                <>
                                  <span
                                    style={$css(
                                      `width:8px;height:8px;border-radius:999px;background:var(--status-${v.m?.tone ?? ''}-dot)`,
                                    )}
                                  />
                                  {$t(v.m?.status)}
                                  <span style={{ width: '1px', height: '16px', background: 'rgba(0,0,0,.12)' }} />
                                </>
                              ) : null}
                              <span style={{ fontWeight: '400', color: '#555' }}>{$t(v.m?.pill)}</span>
                            </span>
                            {v.mNotS3 ? (
                              <>
                                <span style={{ pointerEvents: 'auto', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="outline"
                                    onClick={v.m?.copyId}
                                    style={{
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 18px',
                                      gap: '8px',
                                      background: 'rgba(255,255,255,.95)',
                                      color: '#1a1a1a',
                                      borderColor: 'transparent',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="copy" />
                                    {'Copy ID'}
                                  </button>
                                  {v.canMng ? (
                                    <>
                                      <button
                                        type="button"
                                        onClick={v.m?.edit}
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
                                        {'Edit merchant'}
                                      </button>
                                    </>
                                  ) : null}
                                </span>
                              </>
                            ) : null}
                          </div>
                          {v.mS3 ? (
                            <>
                              <div
                                style={{
                                  position: 'absolute',
                                  right: '24px',
                                  bottom: '24px',
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  justifyContent: 'flex-end',
                                  gap: '8px',
                                  zIndex: '1',
                                }}
                              >
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="outline"
                                  onClick={v.m?.copyId}
                                  style={{
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 18px',
                                    gap: '8px',
                                    background: 'rgba(255,255,255,.95)',
                                    color: '#1a1a1a',
                                    borderColor: 'transparent',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="copy" />
                                  {'Copy ID'}
                                </button>
                                {v.canMng ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={v.m?.edit}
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
                                      {'Edit merchant'}
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ) : null}
                          <div
                            style={{
                              position: 'relative',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '6px',
                              textAlign: 'center',
                              maxWidth: '760px',
                            }}
                          >
                            <h1
                              style={{
                                margin: '0',
                                fontSize: '40px',
                                lineHeight: '48px',
                                fontWeight: '600',
                                letterSpacing: '-0.03em',
                                overflowWrap: 'anywhere',
                                color: '#fff',
                              }}
                            >
                              {$t(v.m?.name)}
                            </h1>
                            <span style={{ fontSize: '15px', color: 'rgba(255,255,255,.82)' }}>{$t(v.m?.handle)}</span>
                          </div>
                          <dl
                            style={{
                              position: 'relative',
                              margin: '0',
                              display: 'flex',
                              flexWrap: 'wrap',
                              justifyContent: 'center',
                              gap: '10px',
                            }}
                          >
                            {$for(v, v.m?.facts, 'f', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '2px',
                                    minWidth: '120px',
                                    padding: '10px 18px',
                                    borderRadius: '18px',
                                    background: 'rgba(255,255,255,.12)',
                                    border: '1px solid rgba(255,255,255,.22)',
                                    WebkitBackdropFilter: 'blur(12px)',
                                    backdropFilter: 'blur(12px)',
                                  }}
                                >
                                  <dt style={{ fontSize: '12px', lineHeight: '16px', color: 'rgba(255,255,255,.75)' }}>
                                    {$t(v.f?.k)}
                                  </dt>
                                  <dd
                                    style={$css(
                                      `margin:0;font-size:17px;line-height:24px;font-weight:600;font-family:${v.f?.ff ?? ''}`,
                                    )}
                                  >
                                    {$t(v.f?.v)}
                                  </dd>
                                </div>
                              </>
                            ))}
                          </dl>
                        </div>
                        <div
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '-78px',
                            transform: 'translateX(-50%)',
                            width: '156px',
                            height: '156px',
                          }}
                        >
                          {v.m?.hasLogo ? (
                            <>
                              <img
                                src={v.m?.logo}
                                alt={`${v.m?.name ?? ''} logo`}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  borderRadius: '999px',
                                  padding: '24px',
                                  objectFit: 'contain',
                                  background: '#fff',
                                  border: '1px solid var(--border)',
                                  boxShadow: 'var(--shadow-md)',
                                  boxSizing: 'border-box',
                                }}
                              />
                            </>
                          ) : null}
                          {v.m?.noLogo ? (
                            <>
                              <span
                                aria-hidden="true"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  borderRadius: '999px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '52px',
                                  fontWeight: '600',
                                  background: '#fff',
                                  color: 'var(--primary)',
                                  border: '1px solid var(--border)',
                                  boxShadow: 'var(--shadow-md)',
                                  boxSizing: 'border-box',
                                }}
                              >
                                {$t(v.m?.ini)}
                              </span>
                            </>
                          ) : null}
                        </div>
                      </div>
                      <div
                        style={{
                          marginTop: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          padding: '20px 24px',
                          borderRadius: '24px',
                          background: 'var(--glass-bg, var(--card))',
                          WebkitBackdropFilter: 'var(--glass-blur)',
                          backdropFilter: 'var(--glass-blur)',
                          border: '1px solid var(--glass-border, var(--border))',
                          boxShadow: 'var(--glass-shadow, none)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px 16px',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '13px',
                              lineHeight: '18px',
                              fontWeight: '500',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'About this merchant'}
                          </span>
                          <div
                            data-variant="default"
                            data-slot="tabs-list"
                            role="tablist"
                            aria-label="Language"
                            style={{
                              display: 'flex',
                              gap: '2px',
                              padding: '3px',
                              borderRadius: '999px',
                              background: 'var(--muted)',
                            }}
                          >
                            {$for(v, v.m?.langs, 't', (v) => (
                              <>
                                <button
                                  data-state={v.t?.st}
                                  data-slot="tabs-trigger"
                                  type="button"
                                  role="tab"
                                  aria-selected={v.t?.sel}
                                  onClick={v.t?.go}
                                  style={$css(
                                    `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                  )}
                                >
                                  {$t(v.t?.l)}
                                </button>
                              </>
                            ))}
                          </div>
                        </div>
                        <p
                          style={$css(
                            `margin:0;font-size:16px;line-height:26px;color:${v.m?.detFg ?? ''};white-space:pre-line`,
                          )}
                        >
                          {$t(v.m?.details)}
                        </p>
                      </div>
                    </section>
                  </>
                ) : null}{' '}
                {v.hdrClassic ? (
                  <>
                    <section
                      aria-label={v.m?.name}
                      style={{ position: 'relative', flex: 'none', padding: '96px 32px 0' }}
                    >
                      {' '}
                      <div style={{ position: 'relative' }}>
                        {' '}
                        <div
                          aria-hidden="true"
                          style={$css(
                            `position:absolute;top:-96px;left:-32px;right:-32px;height:calc(50% + 96px);border-radius:28px;overflow:hidden;background-color:#3b1a6b;background-image:${v.m?.heroBg ?? ''};background-size:cover;background-position:center`,
                          )}
                        />{' '}
                        <div
                          style={{
                            position: 'relative',
                            padding: '36px 40px',
                            borderRadius: '24px',
                            background: 'var(--glass-bg, rgba(255,255,255,.42))',
                            WebkitBackdropFilter: 'var(--glass-blur, blur(28px) saturate(170%))',
                            backdropFilter: 'var(--glass-blur, blur(28px) saturate(170%))',
                            border: '1px solid var(--glass-border, rgba(255,255,255,.7))',
                            boxShadow: 'var(--glass-shadow, 0 12px 40px -14px rgba(76,29,149,.22))',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            gap: '28px 48px',
                          }}
                        >
                          {' '}
                          <div
                            style={{
                              flex: '0 0 200px',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '14px',
                              marginInline: 'auto',
                            }}
                          >
                            {' '}
                            <div
                              style={{ position: 'relative', width: '184px', height: '184px', marginBottom: '10px' }}
                            >
                              {' '}
                              {v.m?.hasLogo ? (
                                <>
                                  <img
                                    src={v.m?.logo}
                                    alt={`${v.m?.name ?? ''} logo`}
                                    style={{
                                      width: '184px',
                                      height: '184px',
                                      borderRadius: '999px',
                                      padding: '28px',
                                      objectFit: 'contain',
                                      background: '#fff',
                                      border: '1px solid var(--border)',
                                      boxShadow: 'var(--shadow-md)',
                                      boxSizing: 'border-box',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.m?.noLogo ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: '184px',
                                      height: '184px',
                                      borderRadius: '999px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontSize: '56px',
                                      fontWeight: '600',
                                      background: 'color-mix(in oklab, var(--primary) 12%, var(--card))',
                                      color: 'var(--primary)',
                                      border: '1px solid var(--border)',
                                      boxSizing: 'border-box',
                                    }}
                                  >
                                    {$t(v.m?.ini)}
                                  </span>
                                </>
                              ) : null}{' '}
                              {v.mNotS3 ? (
                                <>
                                  <span
                                    style={$css(
                                      `position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap;background:var(--status-${v.m?.tone ?? ''}-bg);color:var(--status-${v.m?.tone ?? ''}-fg);border:1px solid var(--status-${v.m?.tone ?? ''}-border);box-shadow:var(--shadow-sm)`,
                                    )}
                                  >
                                    <span
                                      style={$css(
                                        `width:7px;height:7px;border-radius:999px;background:var(--status-${v.m?.tone ?? ''}-dot)`,
                                      )}
                                    />
                                    {$t(v.m?.status)}
                                  </span>
                                </>
                              ) : null}{' '}
                            </div>{' '}
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '13px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              <span aria-hidden="true" style={{ display: 'flex' }}>
                                <Ext $c={DS.Icon} name="calendar" />
                              </span>
                              <>
                                {'Partner since '}
                                {$t(v.m?.created)}
                              </>
                            </span>{' '}
                          </div>{' '}
                          <div
                            style={{
                              flex: '1 1 420px',
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '24px',
                            }}
                          >
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '12px 16px',
                              }}
                            >
                              {' '}
                              <h1
                                style={{
                                  flex: '1 1 280px',
                                  minWidth: '0',
                                  margin: '0',
                                  fontSize: '40px',
                                  lineHeight: '48px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.03em',
                                  overflowWrap: 'anywhere',
                                }}
                              >
                                {$t(v.m?.name)}
                              </h1>{' '}
                              <div
                                style={{
                                  flex: 'none',
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'center',
                                  gap: '8px',
                                }}
                              >
                                {' '}
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="outline"
                                  onClick={v.m?.copyId}
                                  style={{ height: '40px', borderRadius: '999px', padding: '0 18px', gap: '8px' }}
                                >
                                  <Ext $c={DS.Icon} name="copy" />
                                  {'Copy ID'}
                                </button>{' '}
                                {v.canMng ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={v.m?.edit}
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
                                      {'Edit merchant'}
                                    </button>
                                  </>
                                ) : null}{' '}
                              </div>{' '}
                            </div>{' '}
                            <dl style={{ margin: '0', display: 'flex', flexWrap: 'wrap', gap: '16px 48px' }}>
                              {$for(v, v.m?.facts, 'f', (v) => (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                                    <dt
                                      style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.f?.k)}
                                    </dt>
                                    <dd
                                      style={$css(
                                        `margin:0;font-size:22px;line-height:30px;font-weight:500;letter-spacing:-0.01em;font-family:${v.f?.ff ?? ''}`,
                                      )}
                                    >
                                      {$t(v.f?.v)}
                                    </dd>
                                  </div>
                                </>
                              ))}
                            </dl>{' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                                paddingTop: '20px',
                                borderTop: '1px solid var(--border)',
                              }}
                            >
                              {' '}
                              <div
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '8px 16px',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: '13px',
                                    lineHeight: '18px',
                                    fontWeight: '500',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {'About this merchant'}
                                </span>
                                <div
                                  data-variant="default"
                                  data-slot="tabs-list"
                                  role="tablist"
                                  aria-label="Language"
                                  style={{
                                    display: 'flex',
                                    gap: '2px',
                                    padding: '3px',
                                    borderRadius: '999px',
                                    background: 'var(--muted)',
                                  }}
                                >
                                  {$for(v, v.m?.langs, 't', (v) => (
                                    <>
                                      <button
                                        data-state={v.t?.st}
                                        data-slot="tabs-trigger"
                                        type="button"
                                        role="tab"
                                        aria-selected={v.t?.sel}
                                        onClick={v.t?.go}
                                        style={$css(
                                          `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                        )}
                                      >
                                        {$t(v.t?.l)}
                                      </button>
                                    </>
                                  ))}
                                </div>
                              </div>{' '}
                              <p
                                style={$css(
                                  `margin:0;font-size:16px;line-height:26px;color:${v.m?.detFg ?? ''};white-space:pre-line;max-width:760px`,
                                )}
                              >
                                {$t(v.m?.details)}
                              </p>{' '}
                            </div>{' '}
                          </div>{' '}
                        </div>{' '}
                      </div>{' '}
                    </section>
                  </>
                ) : null}{' '}
                <style>{'[data-ub-metrics][data-mer-kpi="1"]{grid-auto-columns:minmax(200px,1fr)!important}'}</style>
                <div style={$css(`padding:${v.kpiPad ?? ''}`)}>
                  <div
                    data-ub-metrics=""
                    data-mer-kpi={v.kpiFlag}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                      gap: '16px',
                      padding: '0 32px',
                    }}
                  >
                    {' '}
                    {$for(v, v.m?.kpis, 'k', (v) => (
                      <>
                        <div
                          style={$css(
                            `min-width:0;display:flex;flex-direction:column;gap:10px;padding:20px 22px;box-sizing:border-box;border-radius:28px;background:var(--glass-bg, var(--card));-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);border:1px solid ${v.k?.mc?.bd ?? ''};box-shadow:var(--glass-shadow, none)`,
                          )}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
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
                              {v.k?.mc?.phH ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      display: 'block',
                                      width: '16px',
                                      height: '16px',
                                      backgroundColor: 'currentColor',
                                      WebkitMask: "url('assets/icons/phosphor/handshake.svg') center/contain no-repeat",
                                      mask: "url('assets/icons/phosphor/handshake.svg') center/contain no-repeat",
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.k?.mc?.phS ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      display: 'block',
                                      width: '16px',
                                      height: '16px',
                                      backgroundColor: 'currentColor',
                                      WebkitMask:
                                        "url('assets/icons/phosphor/storefront.svg') center/contain no-repeat",
                                      mask: "url('assets/icons/phosphor/storefront.svg') center/contain no-repeat",
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.k?.mc?.phT ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      display: 'block',
                                      width: '16px',
                                      height: '16px',
                                      backgroundColor: 'currentColor',
                                      WebkitMask: "url('assets/icons/phosphor/ticket.svg') center/contain no-repeat",
                                      mask: "url('assets/icons/phosphor/ticket.svg') center/contain no-repeat",
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.k?.mc?.notPh ? (
                                <>
                                  <Ext $c={DS.Icon} name={v.k?.mc?.icon} />
                                </>
                              ) : null}
                            </span>
                            <span
                              style={{
                                flex: '1',
                                minWidth: '0',
                                fontSize: '14px',
                                lineHeight: '20px',
                                fontWeight: '500',
                              }}
                            >
                              {$t(v.k?.mc?.label)}
                            </span>
                            {v.k?.mc?.hasTip ? (
                              <>
                                <span
                                  role="img"
                                  tabindex="0"
                                  aria-label={v.k?.mc?.tip}
                                  title={v.k?.mc?.tip}
                                  style={{
                                    flex: 'none',
                                    display: 'inline-flex',
                                    color: 'var(--muted-foreground)',
                                    cursor: 'help',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="info" />
                                </span>
                              </>
                            ) : null}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                            <span style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '0' }}>
                              <span
                                style={$css(
                                  `font-size:30px;line-height:38px;font-weight:600;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;white-space:nowrap;color:${v.k?.mc?.vc ?? ''}`,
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
                            {v.k?.mc?.hasSub ? (
                              <>
                                <span
                                  style={{ fontSize: '12px', lineHeight: '17px', color: 'var(--muted-foreground)' }}
                                >
                                  <span style={$css(`font-weight:600;color:${v.k?.mc?.leadC ?? ''}`)}>
                                    {$t(v.k?.mc?.lead)}
                                  </span>
                                  {$t(v.k?.mc?.sub)}
                                </span>
                              </>
                            ) : null}
                          </div>
                        </div>
                      </>
                    ))}{' '}
                  </div>
                </div>{' '}
                <div
                  style={{
                    margin: '0 32px',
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
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px 16px',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                      <span
                        style={{ fontSize: '19px', lineHeight: '26px', fontWeight: '600', letterSpacing: '-0.015em' }}
                      >
                        {'Brands'}
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                        {'Each brand has its own channel, store locations, offers and rewards.'}
                      </span>
                    </div>
                    {v.canMng ? (
                      <>
                        <button
                          type="button"
                          data-slot="button"
                          data-variant="default"
                          onClick={v.m?.addBrand}
                          style={{ height: '40px', borderRadius: '999px', padding: '0 18px', gap: '6px' }}
                        >
                          <Ext $c={DS.Icon} name="plus" />
                          {'Add brand'}
                        </button>
                      </>
                    ) : null}
                  </div>{' '}
                  {v.m?.hasBrands ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '10px 12px',
                          marginBottom: '12px',
                        }}
                      >
                        {v.tb_mbr?.hasF ? (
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
                                value={$val(v.tb_mbr?.f)}
                                onChange={v.tb_mbr?.setF}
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
                                {$for(v, v.tb_mbr?.opts, 'o', (v) => (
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
                            value={$val(v.tb_mbr?.q)}
                            onChange={v.tb_mbr?.setQ}
                            placeholder="Search brands"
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
                        <table data-slot="table" style={{ width: '100%', minWidth: '920px' }}>
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head" style={{ width: '30%' }}>
                                {'Brand'}
                              </th>
                              <th data-slot="table-head">{'Channel'}</th>
                              <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                {'Locations'}
                              </th>
                              <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                {'Offers'}
                              </th>
                              <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                {'Rewards'}
                              </th>
                              <th data-slot="table-head">{'Status'}</th>
                              <th data-slot="table-head" style={{ width: '1%' }}>
                                <span
                                  style={{
                                    position: 'absolute',
                                    width: '1px',
                                    height: '1px',
                                    overflow: 'hidden',
                                    clip: 'rect(0 0 0 0)',
                                  }}
                                >
                                  {'Open'}
                                </span>
                              </th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {' '}
                            {$for(v, v.m?.brands, 'r', (v) => (
                              <>
                                <tr
                                  data-slot="table-row"
                                  className="mm-row"
                                  tabindex="0"
                                  aria-label={v.r?.aria}
                                  title="View brand"
                                  onClick={v.r?.open}
                                  onKeyDown={v.r?.key}
                                  style={{ cursor: 'pointer' }}
                                >
                                  {' '}
                                  <td data-slot="table-cell">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '0' }}>
                                      {v.r?.hasLogo ? (
                                        <>
                                          <img
                                            src={v.r?.logo}
                                            alt=""
                                            style={{
                                              width: '36px',
                                              height: '36px',
                                              flex: 'none',
                                              borderRadius: '10px',
                                              objectFit: 'contain',
                                              background: '#fff',
                                              border: '1px solid var(--border)',
                                            }}
                                          />
                                        </>
                                      ) : null}
                                      {v.r?.noLogo ? (
                                        <>
                                          <span
                                            aria-hidden="true"
                                            style={{
                                              width: '36px',
                                              height: '36px',
                                              flex: 'none',
                                              borderRadius: '10px',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              fontSize: '13px',
                                              fontWeight: '600',
                                              background: 'color-mix(in oklab, var(--primary) 12%, var(--card))',
                                              color: 'var(--primary)',
                                            }}
                                          >
                                            {$t(v.r?.ini)}
                                          </span>
                                        </>
                                      ) : null}
                                      <div
                                        style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}
                                      >
                                        <span
                                          title={v.r?.name}
                                          style={{
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                            maxWidth: '260px',
                                          }}
                                        >
                                          {$t(v.r?.name)}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          <span style={{ fontFamily: 'var(--font-mono)' }}>{$t(v.r?.code)}</span>
                                          <>
                                            {' · '}
                                            {$t(v.r?.id)}
                                          </>
                                        </span>
                                      </div>
                                    </div>
                                  </td>{' '}
                                  <td data-slot="table-cell">{$t(v.r?.channel)}</td>{' '}
                                  <td
                                    data-slot="table-cell"
                                    style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.r?.locs)}
                                  </td>{' '}
                                  <td
                                    data-slot="table-cell"
                                    style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.r?.offers)}
                                  </td>{' '}
                                  <td
                                    data-slot="table-cell"
                                    style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.r?.rewards)}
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
                                  <td data-slot="table-cell">
                                    <span
                                      aria-hidden="true"
                                      style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-right" />
                                    </span>
                                  </td>{' '}
                                </tr>
                              </>
                            ))}{' '}
                          </tbody>
                        </table>
                        {v.tb_mbr?.pg?.show ? (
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
                                {$t(v.tb_mbr?.pg?.range)}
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
                                      onClick={v.tb_mbr?.pg?.prev}
                                      disabled={v.tb_mbr?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_mbr?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P0)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_mbr?.pg?.items, 'it', (v) => (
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
                                              className={$cx(undefined, P0)}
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
                                      onClick={v.tb_mbr?.pg?.next}
                                      disabled={v.tb_mbr?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_mbr?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P0)}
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
                    </>
                  ) : null}{' '}
                  {v.m?.noBrands ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '32px 16px',
                          border: '1px dashed var(--border)',
                          borderRadius: '16px',
                          textAlign: 'center',
                        }}
                      >
                        <span style={{ fontSize: '15px', fontWeight: '600' }}>{'No brand yet'}</span>
                        <span
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: 'var(--muted-foreground)',
                            maxWidth: '420px',
                          }}
                        >
                          {'Add the first brand so you can attach store locations, offers and rewards to it.'}
                        </span>
                        {v.canMng ? (
                          <>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="default"
                              data-size="sm"
                              onClick={v.m?.addBrand}
                              style={{ borderRadius: '999px' }}
                            >
                              {'Add brand'}
                            </button>
                          </>
                        ) : null}
                      </div>
                    </>
                  ) : null}{' '}
                </div>
              </>
            ) : null}
            {v.isBrand ? (
              <>
                {v.b?.isSubOffer ? (
                  <>
                    <OfferHubV3
                      embed={true}
                      viewOnly={true}
                      openId={v.b?.subId}
                      backLabel={v.b?.name}
                      onClose={v.b?.closeSub}
                    />
                  </>
                ) : null}
                {v.b?.isSubReward ? (
                  <>
                    <RewardsCollectionsV3
                      embed={true}
                      hideCrumb={true}
                      readOnly={true}
                      openId={v.b?.subId}
                      backLabel={v.b?.name}
                      onClose={v.b?.closeSub}
                    />
                  </>
                ) : null}
                {v.b?.noSub ? (
                  <>
                    {' '}
                    {v.hdrNotch ? (
                      <>
                        <section
                          aria-label={v.b?.name}
                          style={{ position: 'relative', flex: 'none', padding: '84px 32px 0' }}
                        >
                          <div style={{ position: 'relative' }}>
                            <div
                              style={$css(
                                `position:relative;display:flex;flex-direction:column;align-items:center;gap:20px;padding:${v.heroPad ?? ''};border-radius:32px;background-color:#3b1a6b;background-image:${v.b?.heroBg ?? ''};background-size:cover;background-position:center;color:#fff;-webkit-mask:radial-gradient(circle 90px at 50% 0, transparent 89.5px, #000 90.5px);mask:radial-gradient(circle 90px at 50% 0, transparent 89.5px, #000 90.5px);box-shadow:var(--glass-shadow, 0 12px 40px -14px rgba(76,29,149,.22))`,
                              )}
                            >
                              <div
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  borderRadius: '32px',
                                  background: 'linear-gradient(180deg, rgba(20,6,40,.15) 0%, rgba(20,6,40,.55) 100%)',
                                  pointerEvents: 'none',
                                }}
                              />
                              <div
                                style={$css(
                                  `position:absolute;left:24px;right:24px;top:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:${v.topJ ?? ''};gap:8px;pointer-events:none`,
                                )}
                              >
                                {v.mS3 ? (
                                  <>
                                    <button
                                      type="button"
                                      aria-label={v.backAria}
                                      onClick={v.goBack}
                                      style={{
                                        pointerEvents: 'auto',
                                        height: '40px',
                                        padding: '0 16px',
                                        borderRadius: '999px',
                                        border: '1px solid rgba(255,255,255,.45)',
                                        background: 'rgba(255,255,255,.12)',
                                        color: '#fff',
                                        font: 'inherit',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      <Ext $c={DS.Icon} name="arrow-left" />
                                      {'Back'}
                                    </button>
                                  </>
                                ) : null}
                                <span
                                  style={{
                                    pointerEvents: 'auto',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    height: '40px',
                                    padding: '0 16px',
                                    borderRadius: '999px',
                                    background: 'rgba(255,255,255,.95)',
                                    color: '#1a1a1a',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    boxShadow: 'var(--shadow-sm)',
                                  }}
                                >
                                  <span
                                    style={$css(
                                      `width:8px;height:8px;border-radius:999px;background:var(--status-${v.b?.tone ?? ''}-dot)`,
                                    )}
                                  />
                                  {$t(v.b?.status)}
                                  {v.b?.hasPill ? (
                                    <>
                                      <span style={{ width: '1px', height: '16px', background: 'rgba(0,0,0,.12)' }} />
                                      <span style={{ fontWeight: '400', color: '#555' }}>{$t(v.b?.pill)}</span>
                                    </>
                                  ) : null}
                                </span>
                                {v.mNotS3 ? (
                                  <>
                                    <span
                                      style={{ pointerEvents: 'auto', display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                                    >
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="outline"
                                        onClick={v.b?.copyId}
                                        style={{
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 18px',
                                          gap: '8px',
                                          background: 'rgba(255,255,255,.95)',
                                          color: '#1a1a1a',
                                          borderColor: 'transparent',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="copy" />
                                        {'Copy ID'}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={v.b?.edit}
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
                                        {$t(v.editBL)}
                                      </button>
                                    </span>
                                  </>
                                ) : null}
                              </div>
                              {v.mS3 ? (
                                <>
                                  <div
                                    style={{
                                      position: 'absolute',
                                      right: '24px',
                                      bottom: '24px',
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      justifyContent: 'flex-end',
                                      gap: '8px',
                                      zIndex: '1',
                                    }}
                                  >
                                    <button
                                      type="button"
                                      data-slot="button"
                                      data-variant="outline"
                                      onClick={v.b?.copyId}
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 18px',
                                        gap: '8px',
                                        background: 'rgba(255,255,255,.95)',
                                        color: '#1a1a1a',
                                        borderColor: 'transparent',
                                      }}
                                    >
                                      <Ext $c={DS.Icon} name="copy" />
                                      {'Copy ID'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={v.b?.edit}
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
                                      {$t(v.editBL)}
                                    </button>
                                  </div>
                                </>
                              ) : null}
                              <div
                                style={{
                                  position: 'relative',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  gap: '6px',
                                  textAlign: 'center',
                                  maxWidth: '760px',
                                }}
                              >
                                <h1
                                  style={{
                                    margin: '0',
                                    fontSize: '40px',
                                    lineHeight: '48px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.03em',
                                    overflowWrap: 'anywhere',
                                    color: '#fff',
                                  }}
                                >
                                  {$t(v.b?.name)}
                                </h1>
                                <span style={{ fontSize: '15px', color: 'rgba(255,255,255,.82)' }}>
                                  {$t(v.b?.handle)}
                                </span>
                              </div>
                              <dl
                                style={{
                                  position: 'relative',
                                  margin: '0',
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  justifyContent: 'center',
                                  gap: '10px',
                                }}
                              >
                                {$for(v, v.b?.facts, 'f', (v) => (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '2px',
                                        minWidth: '120px',
                                        padding: '10px 18px',
                                        borderRadius: '18px',
                                        background: 'rgba(255,255,255,.12)',
                                        border: '1px solid rgba(255,255,255,.22)',
                                        WebkitBackdropFilter: 'blur(12px)',
                                        backdropFilter: 'blur(12px)',
                                      }}
                                    >
                                      <dt
                                        style={{ fontSize: '12px', lineHeight: '16px', color: 'rgba(255,255,255,.75)' }}
                                      >
                                        {$t(v.f?.k)}
                                      </dt>
                                      <dd
                                        style={$css(
                                          `margin:0;font-size:17px;line-height:24px;font-weight:600;font-family:${v.f?.ff ?? ''}`,
                                        )}
                                      >
                                        {$t(v.f?.v)}
                                      </dd>
                                    </div>
                                  </>
                                ))}
                              </dl>
                            </div>
                            <div
                              style={{
                                position: 'absolute',
                                left: '50%',
                                top: '-78px',
                                transform: 'translateX(-50%)',
                                width: '156px',
                                height: '156px',
                              }}
                            >
                              {v.b?.hasLogo ? (
                                <>
                                  <img
                                    src={v.b?.logo}
                                    alt={`${v.b?.name ?? ''} logo`}
                                    style={{
                                      width: '100%',
                                      height: '100%',
                                      borderRadius: '999px',
                                      padding: '24px',
                                      objectFit: 'contain',
                                      background: '#fff',
                                      border: '1px solid var(--border)',
                                      boxShadow: 'var(--shadow-md)',
                                      boxSizing: 'border-box',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.b?.noLogo ? (
                                <>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: '100%',
                                      height: '100%',
                                      borderRadius: '999px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontSize: '52px',
                                      fontWeight: '600',
                                      background: '#fff',
                                      color: 'var(--primary)',
                                      border: '1px solid var(--border)',
                                      boxShadow: 'var(--shadow-md)',
                                      boxSizing: 'border-box',
                                    }}
                                  >
                                    {$t(v.b?.ini)}
                                  </span>
                                </>
                              ) : null}
                            </div>
                          </div>
                          <div
                            style={{
                              marginTop: '16px',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              padding: '20px 24px',
                              borderRadius: '24px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--glass-border, var(--border))',
                              boxShadow: 'var(--glass-shadow, none)',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '8px 16px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '13px',
                                  lineHeight: '18px',
                                  fontWeight: '500',
                                  color: 'var(--muted-foreground)',
                                }}
                              >
                                {'About this brand'}
                              </span>
                              <div
                                data-variant="default"
                                data-slot="tabs-list"
                                role="tablist"
                                aria-label="Language"
                                style={{
                                  display: 'flex',
                                  gap: '2px',
                                  padding: '3px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                }}
                              >
                                {$for(v, v.b?.langs, 't', (v) => (
                                  <>
                                    <button
                                      data-state={v.t?.st}
                                      data-slot="tabs-trigger"
                                      type="button"
                                      role="tab"
                                      aria-selected={v.t?.sel}
                                      onClick={v.t?.go}
                                      style={$css(
                                        `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                      )}
                                    >
                                      {$t(v.t?.l)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>
                            <p
                              style={$css(
                                `margin:0;font-size:16px;line-height:26px;color:${v.b?.detFg ?? ''};white-space:pre-line`,
                              )}
                            >
                              {$t(v.b?.details)}
                            </p>
                          </div>
                        </section>
                      </>
                    ) : null}{' '}
                    {v.hdrClassic ? (
                      <>
                        <section
                          aria-label={v.b?.name}
                          style={{ position: 'relative', flex: 'none', padding: '96px 32px 0' }}
                        >
                          {' '}
                          <div style={{ position: 'relative' }}>
                            {' '}
                            <div
                              aria-hidden="true"
                              style={$css(
                                `position:absolute;top:-96px;left:-32px;right:-32px;height:calc(50% + 96px);border-radius:28px;overflow:hidden;background-color:#3b1a6b;background-image:${v.b?.heroBg ?? ''};background-size:cover;background-position:center`,
                              )}
                            />{' '}
                            <div
                              style={{
                                position: 'relative',
                                padding: '36px 40px',
                                borderRadius: '24px',
                                background: 'var(--glass-bg, rgba(255,255,255,.42))',
                                WebkitBackdropFilter: 'var(--glass-blur, blur(28px) saturate(170%))',
                                backdropFilter: 'var(--glass-blur, blur(28px) saturate(170%))',
                                border: '1px solid var(--glass-border, rgba(255,255,255,.7))',
                                boxShadow: 'var(--glass-shadow, 0 12px 40px -14px rgba(76,29,149,.22))',
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'flex-start',
                                gap: '28px 48px',
                              }}
                            >
                              {' '}
                              <div
                                style={{
                                  flex: '0 0 200px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  alignItems: 'center',
                                  gap: '14px',
                                  marginInline: 'auto',
                                }}
                              >
                                {' '}
                                <div
                                  style={{
                                    position: 'relative',
                                    width: '184px',
                                    height: '184px',
                                    marginBottom: '10px',
                                  }}
                                >
                                  {' '}
                                  {v.b?.hasLogo ? (
                                    <>
                                      <img
                                        src={v.b?.logo}
                                        alt={`${v.b?.name ?? ''} logo`}
                                        style={{
                                          width: '184px',
                                          height: '184px',
                                          borderRadius: '999px',
                                          padding: '28px',
                                          objectFit: 'contain',
                                          background: '#fff',
                                          border: '1px solid var(--border)',
                                          boxShadow: 'var(--shadow-md)',
                                          boxSizing: 'border-box',
                                        }}
                                      />
                                    </>
                                  ) : null}
                                  {v.b?.noLogo ? (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          width: '184px',
                                          height: '184px',
                                          borderRadius: '999px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          fontSize: '56px',
                                          fontWeight: '600',
                                          background: 'color-mix(in oklab, var(--primary) 12%, var(--card))',
                                          color: 'var(--primary)',
                                          border: '1px solid var(--border)',
                                          boxSizing: 'border-box',
                                        }}
                                      >
                                        {$t(v.b?.ini)}
                                      </span>
                                    </>
                                  ) : null}{' '}
                                  <span
                                    style={$css(
                                      `position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;font-size:13px;font-weight:600;white-space:nowrap;background:var(--status-${v.b?.tone ?? ''}-bg);color:var(--status-${v.b?.tone ?? ''}-fg);border:1px solid var(--status-${v.b?.tone ?? ''}-border);box-shadow:var(--shadow-sm)`,
                                    )}
                                  >
                                    <span
                                      style={$css(
                                        `width:7px;height:7px;border-radius:999px;background:var(--status-${v.b?.tone ?? ''}-dot)`,
                                      )}
                                    />
                                    {$t(v.b?.status)}
                                  </span>{' '}
                                </div>{' '}
                                {v.b?.hasMer ? (
                                  <>
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        fontSize: '13px',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      <span aria-hidden="true" style={{ display: 'flex' }}>
                                        <Ext $c={DS.Icon} name="layers" />
                                      </span>
                                      <>
                                        {'Brand of '}
                                        {$t(v.b?.merchant)}
                                      </>
                                    </span>
                                  </>
                                ) : null}{' '}
                              </div>{' '}
                              <div
                                style={{
                                  flex: '1 1 420px',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '24px',
                                }}
                              >
                                {' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '12px 16px',
                                  }}
                                >
                                  {' '}
                                  <h1
                                    style={{
                                      flex: '1 1 280px',
                                      minWidth: '0',
                                      margin: '0',
                                      fontSize: '40px',
                                      lineHeight: '48px',
                                      fontWeight: '600',
                                      letterSpacing: '-0.03em',
                                      overflowWrap: 'anywhere',
                                    }}
                                  >
                                    {$t(v.b?.name)}
                                  </h1>{' '}
                                  <div
                                    style={{
                                      flex: 'none',
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'center',
                                      gap: '8px',
                                    }}
                                  >
                                    {' '}
                                    <button
                                      type="button"
                                      data-slot="button"
                                      data-variant="outline"
                                      onClick={v.b?.copyId}
                                      style={{ height: '40px', borderRadius: '999px', padding: '0 18px', gap: '8px' }}
                                    >
                                      <Ext $c={DS.Icon} name="copy" />
                                      {'Copy ID'}
                                    </button>{' '}
                                    <button
                                      type="button"
                                      onClick={v.b?.edit}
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
                                      {$t(v.editBL)}
                                    </button>{' '}
                                  </div>{' '}
                                </div>{' '}
                                <dl style={{ margin: '0', display: 'flex', flexWrap: 'wrap', gap: '16px 48px' }}>
                                  {$for(v, v.b?.facts, 'f', (v) => (
                                    <>
                                      <div
                                        style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}
                                      >
                                        <dt
                                          style={{
                                            fontSize: '13px',
                                            lineHeight: '18px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.f?.k)}
                                        </dt>
                                        <dd
                                          style={$css(
                                            `margin:0;font-size:22px;line-height:30px;font-weight:500;letter-spacing:-0.01em;font-family:${v.f?.ff ?? ''}`,
                                          )}
                                        >
                                          {$t(v.f?.v)}
                                        </dd>
                                      </div>
                                    </>
                                  ))}
                                </dl>{' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    paddingTop: '20px',
                                    borderTop: '1px solid var(--border)',
                                  }}
                                >
                                  {' '}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      gap: '8px 16px',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '13px',
                                        lineHeight: '18px',
                                        fontWeight: '500',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      {'About this brand'}
                                    </span>
                                    <div
                                      data-variant="default"
                                      data-slot="tabs-list"
                                      role="tablist"
                                      aria-label="Language"
                                      style={{
                                        display: 'flex',
                                        gap: '2px',
                                        padding: '3px',
                                        borderRadius: '999px',
                                        background: 'var(--muted)',
                                      }}
                                    >
                                      {$for(v, v.b?.langs, 't', (v) => (
                                        <>
                                          <button
                                            data-state={v.t?.st}
                                            data-slot="tabs-trigger"
                                            type="button"
                                            role="tab"
                                            aria-selected={v.t?.sel}
                                            onClick={v.t?.go}
                                            style={$css(
                                              `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                            )}
                                          >
                                            {$t(v.t?.l)}
                                          </button>
                                        </>
                                      ))}
                                    </div>
                                  </div>{' '}
                                  <p
                                    style={$css(
                                      `margin:0;font-size:16px;line-height:26px;color:${v.b?.detFg ?? ''};white-space:pre-line;max-width:760px`,
                                    )}
                                  >
                                    {$t(v.b?.details)}
                                  </p>{' '}
                                </div>{' '}
                              </div>{' '}
                            </div>{' '}
                          </div>{' '}
                        </section>
                      </>
                    ) : null}{' '}
                    <div style={$css(`padding:${v.kpiPad ?? ''};box-sizing:border-box;align-self:stretch`)}>
                      <div
                        data-variant="line"
                        data-slot="tabs-list"
                        role="tablist"
                        data-ub-tabs=""
                        aria-label="Brand sections"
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
                        {$for(v, v.b?.tabs, 't', (v) => (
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
                              {$t(v.t?.l)}
                            </button>
                          </>
                        ))}{' '}
                      </div>
                    </div>{' '}
                    <div style={{ margin: '0 32px', display: 'flex', alignItems: 'flex-start', gap: '24px' }}>
                      {' '}
                      <div
                        style={{
                          flex: '1 1 0',
                          minWidth: '0',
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
                        {v.b?.isOffers ? (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '8px 16px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '19px',
                                  lineHeight: '26px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {'Offers'}
                              </span>
                            </div>{' '}
                            {v.b?.hasOffers ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '10px 12px',
                                    marginBottom: '12px',
                                  }}
                                >
                                  {v.tb_bof?.hasF ? (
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
                                          value={$val(v.tb_bof?.f)}
                                          onChange={v.tb_bof?.setF}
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
                                          {$for(v, v.tb_bof?.opts, 'o', (v) => (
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
                                  <span
                                    style={{
                                      position: 'relative',
                                      display: 'flex',
                                      flex: '1 1 240px',
                                      minWidth: '200px',
                                    }}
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
                                      value={$val(v.tb_bof?.q)}
                                      onChange={v.tb_bof?.setQ}
                                      placeholder="Search offers"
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
                                  <table data-slot="table" style={$css(`width:100%;min-width:${v.ofMinW ?? ''}`)}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head" style={{ width: '34%' }}>
                                          {'Offer'}
                                        </th>
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head">{'Benefit'}</th>
                                          </>
                                        ) : null}
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head">{'Redemption'}</th>
                                          </>
                                        ) : null}
                                        <th data-slot="table-head">{'Valid'}</th>
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                              {'Redemptions'}
                                            </th>
                                          </>
                                        ) : null}
                                        <th data-slot="table-head">{'Status'}</th>
                                        <th data-slot="table-head" style={{ width: '1%' }}>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              width: '1px',
                                              height: '1px',
                                              overflow: 'hidden',
                                              clip: 'rect(0 0 0 0)',
                                            }}
                                          >
                                            {'Open'}
                                          </span>
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {$for(v, v.b?.offers, 'r', (v) => (
                                        <>
                                          <tr
                                            data-slot="table-row"
                                            className="mm-row"
                                            tabindex="0"
                                            aria-label={v.r?.aria}
                                            title="View offer details"
                                            onClick={v.r?.open}
                                            onKeyDown={v.r?.key}
                                            style={{ cursor: 'pointer' }}
                                          >
                                            {' '}
                                            <td data-slot="table-cell">
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '12px',
                                                  minWidth: '0',
                                                }}
                                              >
                                                {v.r?.hasBn ? (
                                                  <>
                                                    <img
                                                      src={v.r?.bn}
                                                      alt=""
                                                      width="40"
                                                      height="40"
                                                      style={{
                                                        flex: 'none',
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '12px',
                                                        objectFit: 'cover',
                                                        background: 'var(--muted)',
                                                        border: '1px solid var(--border)',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                                {v.r?.noBn ? (
                                                  <>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        flex: 'none',
                                                        display: 'flex',
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '12px',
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
                                                    title={v.r?.name}
                                                    style={{
                                                      fontSize: '14px',
                                                      fontWeight: '500',
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                      maxWidth: '260px',
                                                    }}
                                                  >
                                                    {$t(v.r?.name)}
                                                  </span>
                                                  <span
                                                    style={{
                                                      fontSize: '12px',
                                                      color: 'var(--muted-foreground)',
                                                      whiteSpace: 'nowrap',
                                                    }}
                                                  >
                                                    <span style={{ fontFamily: 'var(--font-mono)' }}>
                                                      {$t(v.r?.id)}
                                                    </span>
                                                  </span>
                                                </div>
                                              </div>
                                            </td>{' '}
                                            {v.mNotS3 ? (
                                              <>
                                                <td data-slot="table-cell" style={{ fontWeight: '600' }}>
                                                  {$t(v.r?.benefit)}
                                                </td>
                                              </>
                                            ) : null}{' '}
                                            {v.mNotS3 ? (
                                              <>
                                                <td data-slot="table-cell">{$t(v.r?.method)}</td>
                                              </>
                                            ) : null}{' '}
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                fontVariantNumeric: 'tabular-nums',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.r?.valid)}
                                            </td>{' '}
                                            {v.mNotS3 ? (
                                              <>
                                                <td
                                                  data-slot="table-cell"
                                                  style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                                >
                                                  {$t(v.r?.red)}
                                                </td>
                                              </>
                                            ) : null}{' '}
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
                                            <td data-slot="table-cell">
                                              <span
                                                aria-hidden="true"
                                                style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-right" />
                                              </span>
                                            </td>{' '}
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                  {v.tb_bof?.pg?.show ? (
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
                                          {$t(v.tb_bof?.pg?.range)}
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
                                                onClick={v.tb_bof?.pg?.prev}
                                                disabled={v.tb_bof?.pg?.prevDis}
                                                aria-label="Go to previous page"
                                                style={$css(
                                                  `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_bof?.pg?.prevOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-left" />
                                                <span>{'Previous'}</span>
                                              </button>
                                            </li>
                                            {$for(v, v.tb_bof?.pg?.items, 'it', (v) => (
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
                                                        className={$cx(undefined, P0)}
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
                                                onClick={v.tb_bof?.pg?.next}
                                                disabled={v.tb_bof?.pg?.nextDis}
                                                aria-label="Go to next page"
                                                style={$css(
                                                  `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_bof?.pg?.nextOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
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
                              </>
                            ) : null}{' '}
                            {v.b?.noOffers ? (
                              <>
                                <div
                                  style={{
                                    padding: '28px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {
                                    'No offer uses this brand yet. Pick this brand as the merchant when you create an offer in Offer Hub.'
                                  }
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.b?.isRewards ? (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '8px 16px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '19px',
                                  lineHeight: '26px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {'Rewards'}
                              </span>
                            </div>{' '}
                            {v.b?.hasRewards ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '10px 12px',
                                    marginBottom: '12px',
                                  }}
                                >
                                  {v.tb_brw?.hasF ? (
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
                                          value={$val(v.tb_brw?.f)}
                                          onChange={v.tb_brw?.setF}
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
                                          {$for(v, v.tb_brw?.opts, 'o', (v) => (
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
                                  <span
                                    style={{
                                      position: 'relative',
                                      display: 'flex',
                                      flex: '1 1 240px',
                                      minWidth: '200px',
                                    }}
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
                                      value={$val(v.tb_brw?.q)}
                                      onChange={v.tb_brw?.setQ}
                                      placeholder="Search rewards"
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
                                  <table data-slot="table" style={$css(`width:100%;min-width:${v.rwMinW ?? ''}`)}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head" style={$css(`width:${v.rwW0 ?? ''}`)}>
                                          {'Reward'}
                                        </th>
                                        <th data-slot="table-head" style={{ textAlign: 'right', width: '120px' }}>
                                          {'Cost price'}
                                        </th>
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head" style={{ textAlign: 'right', width: '150px' }}>
                                              {'Promo cost price'}
                                            </th>
                                          </>
                                        ) : null}
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head" style={{ width: '240px' }}>
                                              {'Pricing by'}
                                            </th>
                                          </>
                                        ) : null}
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head" style={{ width: '160px' }}>
                                              {'Selling price'}
                                            </th>
                                          </>
                                        ) : null}
                                        {v.mNotS3 ? (
                                          <>
                                            <th data-slot="table-head" style={{ width: '220px' }}>
                                              {'Promo selling price'}
                                            </th>
                                          </>
                                        ) : null}
                                        <th data-slot="table-head" style={$css(`width:${v.rwW1 ?? ''}`)}>
                                          {'Setup status'}
                                        </th>
                                        <th data-slot="table-head" style={$css(`width:${v.rwW2 ?? ''}`)}>
                                          {'Availability'}
                                        </th>
                                        <th data-slot="table-head" style={{ width: '1%' }}>
                                          <span
                                            style={{
                                              position: 'absolute',
                                              width: '1px',
                                              height: '1px',
                                              overflow: 'hidden',
                                              clip: 'rect(0 0 0 0)',
                                            }}
                                          >
                                            {'Open'}
                                          </span>
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {$for(v, v.b?.rewards, 'r', (v) => (
                                        <>
                                          <tr
                                            data-slot="table-row"
                                            className="mm-row"
                                            tabindex="0"
                                            aria-label={v.r?.aria}
                                            title="View reward details"
                                            onClick={v.r?.open}
                                            onKeyDown={v.r?.key}
                                            style={{ cursor: 'pointer' }}
                                          >
                                            <td data-slot="table-cell">
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '12px',
                                                  minWidth: '0',
                                                }}
                                              >
                                                {v.r?.hasBn ? (
                                                  <>
                                                    <img
                                                      src={v.r?.bn}
                                                      alt=""
                                                      width="40"
                                                      height="40"
                                                      style={{
                                                        flex: 'none',
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '12px',
                                                        objectFit: 'cover',
                                                        background: 'var(--muted)',
                                                        border: '1px solid var(--border)',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                                {v.r?.noBn ? (
                                                  <>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        flex: 'none',
                                                        display: 'flex',
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '12px',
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
                                                    title={v.r?.name}
                                                    style={{
                                                      fontSize: '14px',
                                                      fontWeight: '500',
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                      maxWidth: '260px',
                                                    }}
                                                  >
                                                    {$t(v.r?.name)}
                                                  </span>
                                                  <span
                                                    title={v.r?.sub}
                                                    style={{
                                                      fontSize: '12px',
                                                      color: 'var(--muted-foreground)',
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                      maxWidth: '260px',
                                                    }}
                                                  >
                                                    {$t(v.r?.sub)}
                                                  </span>
                                                </div>
                                              </div>
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                textAlign: 'right',
                                                fontVariantNumeric: 'tabular-nums',
                                                whiteSpace: 'nowrap',
                                                paddingInline: '16px',
                                              }}
                                            >
                                              {$t(v.r?.cost)}
                                            </td>
                                            {v.mNotS3 ? (
                                              <>
                                                <td
                                                  data-slot="table-cell"
                                                  style={{
                                                    textAlign: 'right',
                                                    fontVariantNumeric: 'tabular-nums',
                                                    whiteSpace: 'nowrap',
                                                    paddingInline: '16px',
                                                  }}
                                                >
                                                  {v.r?.pcHas ? (
                                                    <>
                                                      <div
                                                        style={{
                                                          display: 'flex',
                                                          flexDirection: 'column',
                                                          alignItems: 'flex-end',
                                                          gap: '2px',
                                                        }}
                                                      >
                                                        <span style={{ fontWeight: '600' }}>{$t(v.r?.pcost)}</span>
                                                        <span
                                                          style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                                        >
                                                          {$t(v.r?.pcMeta)}
                                                        </span>
                                                      </div>
                                                    </>
                                                  ) : null}
                                                  {v.r?.pcNone ? (
                                                    <>
                                                      <span style={{ color: 'var(--muted-foreground)' }}>{'—'}</span>
                                                    </>
                                                  ) : null}
                                                </td>
                                              </>
                                            ) : null}
                                            {v.mNotS3 ? (
                                              <>
                                                <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {$for(v, v.r?.rps, 'q', (v) => (
                                                      <>
                                                        <div
                                                          style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            height: '40px',
                                                            minWidth: '0',
                                                          }}
                                                        >
                                                          <span
                                                            title={v.q?.name}
                                                            style={{
                                                              display: 'inline-flex',
                                                              alignItems: 'center',
                                                              maxWidth: '100%',
                                                              height: '28px',
                                                              padding: '0 12px',
                                                              borderRadius: '999px',
                                                              border: '1px solid var(--border)',
                                                              background: 'var(--muted)',
                                                              fontSize: '13px',
                                                              fontWeight: '500',
                                                              whiteSpace: 'nowrap',
                                                              overflow: 'hidden',
                                                              textOverflow: 'ellipsis',
                                                              boxSizing: 'border-box',
                                                            }}
                                                          >
                                                            <span
                                                              style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
                                                            >
                                                              {$t(v.q?.name)}
                                                            </span>
                                                          </span>
                                                        </div>
                                                      </>
                                                    ))}
                                                    {v.r?.rpNone ? (
                                                      <>
                                                        <div
                                                          style={{
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            alignItems: 'flex-start',
                                                            gap: '6px',
                                                          }}
                                                        >
                                                          <span
                                                            style={{
                                                              fontSize: '12px',
                                                              lineHeight: '16px',
                                                              color: 'var(--muted-foreground)',
                                                            }}
                                                          >
                                                            {'No selling price yet'}
                                                          </span>
                                                        </div>
                                                      </>
                                                    ) : null}
                                                  </div>
                                                </td>
                                              </>
                                            ) : null}
                                            {v.mNotS3 ? (
                                              <>
                                                <td
                                                  data-slot="table-cell"
                                                  style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                                >
                                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {$for(v, v.r?.rps, 'q', (v) => (
                                                      <>
                                                        <div
                                                          style={{
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            justifyContent: 'center',
                                                            height: '40px',
                                                            fontWeight: '500',
                                                          }}
                                                        >
                                                          {$t(v.q?.price)}
                                                        </div>
                                                      </>
                                                    ))}
                                                    {v.r?.rpNone ? (
                                                      <>
                                                        <span style={{ color: 'var(--muted-foreground)' }}>{'—'}</span>
                                                      </>
                                                    ) : null}
                                                  </div>
                                                </td>
                                              </>
                                            ) : null}
                                            {v.mNotS3 ? (
                                              <>
                                                <td
                                                  data-slot="table-cell"
                                                  style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                                >
                                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                    {$for(v, v.r?.rps, 'q', (v) => (
                                                      <>
                                                        <div
                                                          style={{
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            justifyContent: 'center',
                                                            height: '40px',
                                                          }}
                                                        >
                                                          {v.q?.hasPromo ? (
                                                            <>
                                                              <span
                                                                style={{
                                                                  display: 'flex',
                                                                  alignItems: 'center',
                                                                  gap: '6px',
                                                                }}
                                                              >
                                                                <span
                                                                  style={{ fontWeight: '600', color: 'var(--primary)' }}
                                                                >
                                                                  {$t(v.q?.promo)}
                                                                </span>
                                                                <span
                                                                  title={v.q?.offTip}
                                                                  style={{
                                                                    flex: 'none',
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    height: '20px',
                                                                    padding: '0 7px',
                                                                    borderRadius: '999px',
                                                                    fontSize: '11px',
                                                                    fontWeight: '600',
                                                                    background: 'var(--status-danger-bg)',
                                                                    color: 'var(--status-danger-fg)',
                                                                    border:
                                                                      '1px solid var(--status-danger-border, transparent)',
                                                                  }}
                                                                >
                                                                  {$t(v.q?.off)}
                                                                </span>
                                                              </span>
                                                              <span
                                                                style={{
                                                                  fontSize: '12px',
                                                                  color: 'var(--muted-foreground)',
                                                                }}
                                                              >
                                                                {$t(v.q?.promoMeta)}
                                                              </span>
                                                            </>
                                                          ) : null}
                                                          {v.q?.noPromo ? (
                                                            <>
                                                              <span style={{ color: 'var(--muted-foreground)' }}>
                                                                {'—'}
                                                              </span>
                                                            </>
                                                          ) : null}
                                                        </div>
                                                      </>
                                                    ))}
                                                    {v.r?.rpNone ? (
                                                      <>
                                                        <span style={{ color: 'var(--muted-foreground)' }}>{'—'}</span>
                                                      </>
                                                    ) : null}
                                                  </div>
                                                </td>
                                              </>
                                            ) : null}
                                            <td data-slot="table-cell">
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  alignItems: 'flex-start',
                                                  gap: '0',
                                                }}
                                              >
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.r?.st?.bg ?? ''};color:${v.r?.st?.fg ?? ''};border:1px solid ${v.r?.st?.bd ?? ''}`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:${v.r?.st?.dot ?? ''}`,
                                                    )}
                                                  />
                                                  {$t(v.r?.status)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '14px',
                                                    color: 'var(--muted-foreground)',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {$t(v.r?.setup)}
                                                </span>
                                              </div>
                                            </td>
                                            <td data-slot="table-cell">
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  alignItems: 'flex-start',
                                                  gap: '4px',
                                                }}
                                              >
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.r?.av?.bg ?? ''};color:${v.r?.av?.fg ?? ''};border:1px solid ${v.r?.av?.bd ?? ''}`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:${v.r?.av?.dot ?? ''}`,
                                                    )}
                                                  />
                                                  {$t(v.r?.avail)}
                                                </span>
                                              </div>
                                            </td>
                                            <td data-slot="table-cell">
                                              <span
                                                aria-hidden="true"
                                                style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-right" />
                                              </span>
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                  {v.tb_brw?.pg?.show ? (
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
                                          {$t(v.tb_brw?.pg?.range)}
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
                                                onClick={v.tb_brw?.pg?.prev}
                                                disabled={v.tb_brw?.pg?.prevDis}
                                                aria-label="Go to previous page"
                                                style={$css(
                                                  `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_brw?.pg?.prevOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-left" />
                                                <span>{'Previous'}</span>
                                              </button>
                                            </li>
                                            {$for(v, v.tb_brw?.pg?.items, 'it', (v) => (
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
                                                        className={$cx(undefined, P0)}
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
                                                onClick={v.tb_brw?.pg?.next}
                                                disabled={v.tb_brw?.pg?.nextDis}
                                                aria-label="Go to next page"
                                                style={$css(
                                                  `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_brw?.pg?.nextOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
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
                              </>
                            ) : null}{' '}
                            {v.b?.noRewards ? (
                              <>
                                <div
                                  style={{
                                    padding: '28px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {'No reward from this brand yet. Rewards are added from Reward Hub.'}
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.b?.isLocs ? (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '8px 16px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '19px',
                                  lineHeight: '26px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {$t(v.b?.locTitle)}
                              </span>
                            </div>{' '}
                            {v.b?.hasLocs ? (
                              <>
                                {' '}
                                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                                  {' '}
                                  <label
                                    style={{
                                      position: 'relative',
                                      flex: '1 1 260px',
                                      minWidth: '200px',
                                      display: 'flex',
                                    }}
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
                                      value={$val(v.b?.locQ)}
                                      onChange={v.b?.setLocQ}
                                      placeholder={v.b?.locPh}
                                      aria-label={v.b?.locPh}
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
                                  </label>{' '}
                                  <span
                                    style={{
                                      position: 'relative',
                                      display: 'flex',
                                      flex: '0 1 220px',
                                      minWidth: '160px',
                                    }}
                                  >
                                    <select
                                      data-slot="native-select"
                                      aria-label="City or province"
                                      value={$val(v.b?.locCity)}
                                      onChange={v.b?.setLocCity}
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
                                      {$for(v, v.b?.cityOpts, 'o', (v) => (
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
                                </div>{' '}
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
                                  <table data-slot="table" style={$css(`width:100%;min-width:${v.b?.locMinW ?? ''}`)}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head" style={$css(`width:${v.b?.locW0 ?? ''}`)}>
                                          {$t(v.b?.locH0)}
                                        </th>
                                        <th data-slot="table-head" style={$css(`width:${v.b?.locW1 ?? ''}`)}>
                                          {'Address'}
                                        </th>
                                        <th data-slot="table-head" style={$css(`width:${v.b?.locW2 ?? ''}`)}>
                                          {'City / province'}
                                        </th>
                                        <th
                                          data-slot="table-head"
                                          data-ds-new="Toạ độ điểm bán (lat, long)"
                                          style={$css(`width:${v.b?.locW3 ?? ''}`)}
                                        >
                                          {'Lat, Long'}
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {$for(v, v.b?.locs, 'r', (v) => (
                                        <>
                                          <tr
                                            data-slot="table-row"
                                            onClick={v.r?.open}
                                            onKeyDown={v.r?.key}
                                            tabindex={v.r?.tab}
                                            aria-label={v.r?.aria}
                                            style={$css(`height:67px;cursor:${v.r?.cur ?? ''}`)}
                                          >
                                            <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '12px',
                                                  minWidth: '0',
                                                }}
                                              >
                                                <span
                                                  aria-hidden="true"
                                                  data-ds-new="Ảnh banner chi nhánh thay icon đầu dòng (16/12/2026)"
                                                  style={{
                                                    flex: 'none',
                                                    display: 'flex',
                                                    width: '64px',
                                                    height: '40px',
                                                    borderRadius: '10px',
                                                    overflow: 'hidden',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    background: 'var(--muted)',
                                                    color: 'var(--muted-foreground)',
                                                    border: '1px solid var(--border)',
                                                  }}
                                                >
                                                  {v.r?.bnHas ? (
                                                    <>
                                                      <img
                                                        src={v.r?.bnSrc}
                                                        alt=""
                                                        style={{
                                                          width: '100%',
                                                          height: '100%',
                                                          objectFit: 'cover',
                                                          display: 'block',
                                                        }}
                                                      />
                                                    </>
                                                  ) : null}
                                                  {v.r?.bnNone ? (
                                                    <>
                                                      <Ext $c={DS.Icon} name="image" />
                                                    </>
                                                  ) : null}
                                                </span>
                                                <div
                                                  data-ds-new="Nội dung hiển thị của chi nhánh dưới tên (16/12/2026)"
                                                  style={{
                                                    flex: '1',
                                                    minWidth: '0',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '4px',
                                                  }}
                                                >
                                                  <span
                                                    title={v.r?.name}
                                                    style={{
                                                      fontSize: '14px',
                                                      fontWeight: '500',
                                                      minWidth: '0',
                                                      overflowWrap: 'anywhere',
                                                      display: '-webkit-box',
                                                      WebkitBoxOrient: 'vertical',
                                                      WebkitLineClamp: '2',
                                                      overflow: 'hidden',
                                                      lineHeight: '20px',
                                                    }}
                                                  >
                                                    {$t(v.r?.name)}
                                                  </span>
                                                  {v.r?.canOpen ? (
                                                    <>
                                                      {v.r?.ctHas ? (
                                                        <>
                                                          <div
                                                            style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}
                                                          >
                                                            {$for(v, v.r?.cts, 'c', (v) => (
                                                              <>
                                                                <span
                                                                  style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    height: '20px',
                                                                    padding: '0 8px',
                                                                    borderRadius: '999px',
                                                                    fontSize: '11px',
                                                                    fontWeight: '500',
                                                                    whiteSpace: 'nowrap',
                                                                    background: 'var(--muted)',
                                                                    color: 'var(--foreground)',
                                                                  }}
                                                                >
                                                                  {$t(v.c?.t)}
                                                                </span>
                                                              </>
                                                            ))}
                                                          </div>
                                                        </>
                                                      ) : null}
                                                      {v.r?.ctNone ? (
                                                        <>
                                                          <span
                                                            style={{
                                                              fontSize: '12px',
                                                              lineHeight: '16px',
                                                              color: 'var(--muted-foreground)',
                                                            }}
                                                          >
                                                            {'No content yet'}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                    </>
                                                  ) : null}
                                                </div>
                                              </div>
                                            </td>
                                            <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                              <span
                                                title={v.r?.addr}
                                                style={{
                                                  fontSize: '14px',
                                                  overflowWrap: 'anywhere',
                                                  display: '-webkit-box',
                                                  WebkitBoxOrient: 'vertical',
                                                  WebkitLineClamp: '2',
                                                  overflow: 'hidden',
                                                  lineHeight: '20px',
                                                }}
                                              >
                                                {$t(v.r?.addr)}
                                              </span>
                                            </td>
                                            <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                              <span
                                                style={{
                                                  fontSize: '14px',
                                                  display: '-webkit-box',
                                                  WebkitBoxOrient: 'vertical',
                                                  WebkitLineClamp: '2',
                                                  overflow: 'hidden',
                                                  lineHeight: '20px',
                                                }}
                                              >
                                                {$t(v.r?.cityC)}
                                              </span>
                                            </td>
                                            <td data-slot="table-cell">
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  fontFamily: 'var(--font-mono)',
                                                  fontSize: '12px',
                                                  lineHeight: '16px',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                <span>
                                                  <>
                                                    {$t(v.r?.lat)}
                                                    {','}
                                                  </>
                                                </span>
                                                <span>{$t(v.r?.lng)}</span>
                                              </div>
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>{' '}
                                  {v.b?.locNoMatch ? (
                                    <>
                                      <div
                                        style={{
                                          padding: '24px 16px',
                                          textAlign: 'center',
                                          fontSize: '14px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.b?.locNoMatchT)}
                                      </div>
                                    </>
                                  ) : null}
                                  {v.tb_blc?.pg?.show ? (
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
                                          {$t(v.tb_blc?.pg?.range)}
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
                                                onClick={v.tb_blc?.pg?.prev}
                                                disabled={v.tb_blc?.pg?.prevDis}
                                                aria-label="Go to previous page"
                                                style={$css(
                                                  `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_blc?.pg?.prevOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-left" />
                                                <span>{'Previous'}</span>
                                              </button>
                                            </li>
                                            {$for(v, v.tb_blc?.pg?.items, 'it', (v) => (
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
                                                        className={$cx(undefined, P0)}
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
                                                onClick={v.tb_blc?.pg?.next}
                                                disabled={v.tb_blc?.pg?.nextDis}
                                                aria-label="Go to next page"
                                                style={$css(
                                                  `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_blc?.pg?.nextOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P0)}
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
                              </>
                            ) : null}{' '}
                            {v.b?.noLocs ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '28px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                  }}
                                >
                                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.b?.noLocT)}</span>
                                  <span
                                    style={{
                                      fontSize: '14px',
                                      lineHeight: '20px',
                                      color: 'var(--muted-foreground)',
                                      maxWidth: '460px',
                                    }}
                                  >
                                    {$t(v.b?.noLocD)}
                                  </span>
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                      </div>{' '}
                      <aside
                        aria-label="Brand preview"
                        data-i18n="off"
                        style={$css(
                          `flex:none;width:348px;position:sticky;top:${v.pvTop ?? ''};align-self:flex-start;display:flex;flex-direction:column;gap:10px`,
                        )}
                      >
                        {' '}
                        <div
                          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
                        >
                          <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                            {'Preview · Consumer app'}
                          </span>
                          <div
                            role="radiogroup"
                            aria-label="Brand preview device"
                            style={{
                              display: 'inline-flex',
                              gap: '2px',
                              padding: '3px',
                              borderRadius: '999px',
                              background: 'var(--muted)',
                            }}
                          >
                            {$for(v, v.pv?.devs, 'o', (v) => (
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
                        <div
                          style={{
                            position: 'relative',
                            width: '348px',
                            height: '700px',
                            borderRadius: '36px',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            background: '#fff',
                            color: '#1a1a2e',
                            border: '1px solid var(--border)',
                            boxShadow: '0 18px 40px -20px rgba(40,10,80,.35)',
                            fontFamily: "var(--font-sans, 'Be Vietnam Pro', sans-serif)",
                          }}
                        >
                          <div
                            style={{
                              flex: 'none',
                              height: '28px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '0 22px',
                              fontSize: '11px',
                              fontWeight: '600',
                            }}
                          >
                            <span>{'9:41'}</span>
                            <span>{'5G ▮'}</span>
                          </div>
                          {v.pv?.isZma ? (
                            <>
                              <div
                                style={{
                                  flex: 'none',
                                  height: '44px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  padding: '0 12px',
                                  borderBottom: '1px solid #ececf0',
                                }}
                              >
                                <Ext $c={DS.Icon} name="chevron-left" />
                                <span
                                  style={{
                                    flex: '1',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    overflow: 'hidden',
                                    whiteSpace: 'nowrap',
                                    textOverflow: 'ellipsis',
                                  }}
                                >
                                  {$t(v.pv?.name)}
                                </span>
                                <span
                                  style={{
                                    height: '26px',
                                    padding: '0 10px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    borderRadius: '999px',
                                    border: '1px solid #ececf0',
                                    fontSize: '12px',
                                  }}
                                >
                                  {'··· '}
                                  <span style={{ width: '1px', height: '12px', background: '#ececf0' }} />
                                  {' ✕'}
                                </span>
                              </div>
                            </>
                          ) : null}
                          <div style={{ position: 'relative', flex: '1', minHeight: '0' }}>
                            {' '}
                            <div
                              style={{
                                position: 'absolute',
                                inset: '0',
                                overflowY: 'auto',
                                overflowX: 'hidden',
                                scrollbarWidth: 'none',
                              }}
                            >
                              {' '}
                              {v.pv?.layC ? (
                                <>
                                  <div data-ds-new="Layout 1: banner full chiều rộng + sheet thông tin (16/12/2026)">
                                    <div
                                      style={$css(
                                        `position:relative;height:232px;background-color:#3b1a6b;background-image:${v.pv?.bannerBg ?? ''};background-size:cover;background-position:center`,
                                      )}
                                    >
                                      {v.pv?.hasBn ? (
                                        <>
                                          <img
                                            src={v.pv?.bannerSrc}
                                            alt=""
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              display: 'block',
                                            }}
                                          />
                                        </>
                                      ) : null}
                                      {v.pv?.hasDots ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              left: '0',
                                              right: '0',
                                              bottom: '34px',
                                              display: 'flex',
                                              justifyContent: 'center',
                                              gap: '4px',
                                            }}
                                          >
                                            {$for(v, v.pv?.dots, 'd', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  aria-label={v.d?.al}
                                                  onClick={v.d?.go}
                                                  style={$css(
                                                    `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                  )}
                                                />
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {v.pv?.notZma ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              top: '34px',
                                              left: '12px',
                                              right: '12px',
                                              display: 'flex',
                                              justifyContent: 'space-between',
                                            }}
                                          >
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '999px',
                                                background: 'rgba(20,20,30,.5)',
                                                color: '#fff',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="arrow-left" />
                                            </span>
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '999px',
                                                background: 'rgba(20,20,30,.5)',
                                                color: '#fff',
                                              }}
                                            >
                                              <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="#fff"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              >
                                                <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                <path d="M16 6l-4-4-4 4" />
                                                <path d="M12 2v13" />
                                              </svg>
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                    <div
                                      style={{
                                        position: 'relative',
                                        marginTop: '-26px',
                                        borderRadius: '24px 24px 0 0',
                                        background: '#fff',
                                        padding: '16px 14px 0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px',
                                      }}
                                    >
                                      <div
                                        style={{ display: 'flex', gap: '10px', alignItems: 'center', minWidth: '0' }}
                                      >
                                        <span
                                          style={{
                                            flex: 'none',
                                            width: '44px',
                                            height: '44px',
                                            borderRadius: '12px',
                                            border: '1px solid #ececf2',
                                            background: '#fff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          {v.pv?.hasLogo ? (
                                            <>
                                              <img
                                                src={v.pv?.logo}
                                                alt=""
                                                style={{
                                                  width: '100%',
                                                  height: '100%',
                                                  objectFit: 'contain',
                                                  padding: '4px',
                                                  boxSizing: 'border-box',
                                                }}
                                              />
                                            </>
                                          ) : null}
                                          {v.pv?.noLogo ? (
                                            <>
                                              <span style={{ fontSize: '15px', fontWeight: '700', color: '#6b2bd9' }}>
                                                {$t(v.pv?.ini)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                        <div
                                          style={{
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontSize: '18px',
                                              lineHeight: '24px',
                                              fontWeight: '700',
                                              overflowWrap: 'anywhere',
                                            }}
                                          >
                                            {$t(v.pv?.name)}
                                          </span>
                                          <span style={{ fontSize: '12px', lineHeight: '16px', color: '#6b2bd9' }}>
                                            {$t(v.pv?.tags)}
                                          </span>
                                        </div>
                                      </div>
                                      <span
                                        style={{
                                          fontSize: '12.5px',
                                          lineHeight: '18px',
                                          color: '#6b6b80',
                                          display: '-webkit-box',
                                          WebkitBoxOrient: 'vertical',
                                          WebkitLineClamp: '3',
                                          overflow: 'hidden',
                                        }}
                                      >
                                        {$t(v.pv?.desc)}
                                      </span>
                                      <span
                                        style={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '4px',
                                          fontSize: '12.5px',
                                          fontWeight: '600',
                                          color: '#2563eb',
                                        }}
                                      >
                                        {'Đọc thêm'}
                                        <Ext $c={DS.Icon} name="chevron-down" />
                                      </span>
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            height: '28px',
                                            padding: '0 10px',
                                            borderRadius: '8px',
                                            background: '#f1f2f6',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          <Ext $c={DS.Icon} name="clock" />
                                          {'Mở cửa: 9h30 - 22h30'}
                                        </span>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            height: '28px',
                                            padding: '0 10px',
                                            borderRadius: '8px',
                                            background: '#f1f2f6',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                          >
                                            <path d="M3 9l1.5-5h15L21 9" />
                                            <path d="M4 9v11h16V9" />
                                            <path d="M9 20v-6h6v6" />
                                          </svg>
                                          {$t(v.pv?.chip)}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {v.pv?.layA ? (
                                <>
                                  <div>
                                    {' '}
                                    <div
                                      style={$css(
                                        `position:relative;height:188px;background-color:#3b1a6b;background-image:${v.pv?.bannerBg ?? ''};background-size:cover;background-position:center`,
                                      )}
                                    >
                                      {v.pv?.hasBn ? (
                                        <>
                                          <img
                                            src={v.pv?.bannerSrc}
                                            alt=""
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              display: 'block',
                                            }}
                                          />
                                        </>
                                      ) : null}{' '}
                                      {v.pv?.hasDots ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              left: '0',
                                              right: '0',
                                              bottom: '62px',
                                              display: 'flex',
                                              justifyContent: 'center',
                                              gap: '4px',
                                            }}
                                          >
                                            {$for(v, v.pv?.dots, 'd', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  aria-label={v.d?.al}
                                                  onClick={v.d?.go}
                                                  style={$css(
                                                    `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                  )}
                                                />
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}{' '}
                                      {v.pv?.notZma ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              top: '34px',
                                              left: '12px',
                                              right: '12px',
                                              display: 'flex',
                                              justifyContent: 'space-between',
                                            }}
                                          >
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '999px',
                                                background: 'rgba(20,20,30,.5)',
                                                color: '#fff',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="arrow-left" />
                                            </span>
                                            <span style={{ display: 'flex', gap: '8px' }}>
                                              <span
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  width: '32px',
                                                  height: '32px',
                                                  borderRadius: '999px',
                                                  background: 'rgba(20,20,30,.5)',
                                                  color: '#fff',
                                                }}
                                              >
                                                <svg
                                                  width="16"
                                                  height="16"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="#fff"
                                                  stroke-width="2"
                                                  stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                >
                                                  <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                  <path d="M16 6l-4-4-4 4" />
                                                  <path d="M12 2v13" />
                                                </svg>
                                              </span>
                                              <span
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  width: '32px',
                                                  height: '32px',
                                                  borderRadius: '999px',
                                                  background: 'rgba(20,20,30,.5)',
                                                  color: '#fff',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="house" />
                                              </span>
                                            </span>
                                          </div>
                                        </>
                                      ) : null}{' '}
                                    </div>{' '}
                                    <div
                                      style={{
                                        position: 'relative',
                                        margin: '-52px 12px 0',
                                        padding: '14px',
                                        borderRadius: '20px',
                                        background: '#fff',
                                        boxShadow: '0 8px 24px -10px rgba(40,10,80,.25)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '12px',
                                      }}
                                    >
                                      {' '}
                                      <div
                                        style={{ display: 'flex', gap: '12px', alignItems: 'center', minWidth: '0' }}
                                      >
                                        {' '}
                                        <span
                                          style={{
                                            flex: 'none',
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '14px',
                                            border: '1px solid #ececf2',
                                            background: '#fff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          {v.pv?.hasLogo ? (
                                            <>
                                              <img
                                                src={v.pv?.logo}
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
                                          {v.pv?.noLogo ? (
                                            <>
                                              <span style={{ fontSize: '18px', fontWeight: '700', color: '#6b2bd9' }}>
                                                {$t(v.pv?.ini)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>{' '}
                                        <div
                                          style={{
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontSize: '18px',
                                              lineHeight: '24px',
                                              fontWeight: '700',
                                              overflowWrap: 'anywhere',
                                            }}
                                          >
                                            {$t(v.pv?.name)}
                                          </span>
                                          <span style={{ fontSize: '13px', lineHeight: '18px', color: '#6b2bd9' }}>
                                            {$t(v.pv?.tags)}
                                          </span>
                                        </div>{' '}
                                      </div>{' '}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            height: '28px',
                                            padding: '0 10px',
                                            borderRadius: '8px',
                                            background: '#f1f2f6',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          <Ext $c={DS.Icon} name="clock" />
                                          {'Mở cửa: 9h30 - 22h30'}
                                        </span>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            height: '28px',
                                            padding: '0 10px',
                                            borderRadius: '8px',
                                            background: '#f1f2f6',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                          >
                                            <path d="M3 9l1.5-5h15L21 9" />
                                            <path d="M4 9v11h16V9" />
                                            <path d="M9 20v-6h6v6" />
                                          </svg>
                                          {$t(v.pv?.chip)}
                                        </span>
                                      </div>{' '}
                                    </div>{' '}
                                  </div>
                                </>
                              ) : null}
                              {v.pv?.layB ? (
                                <>
                                  <div>
                                    {' '}
                                    <div
                                      style={$css(
                                        `position:relative;height:196px;background-color:#3b1a6b;background-image:${v.pv?.bannerBgB ?? ''};background-size:cover;background-position:center`,
                                      )}
                                    >
                                      {v.pv?.hasBn ? (
                                        <>
                                          <img
                                            src={v.pv?.bannerSrc}
                                            alt=""
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              width: '100%',
                                              height: '100%',
                                              objectFit: 'cover',
                                              display: 'block',
                                            }}
                                          />
                                        </>
                                      ) : null}{' '}
                                      {v.pv?.hasDots ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              left: '0',
                                              right: '0',
                                              bottom: '8px',
                                              display: 'flex',
                                              justifyContent: 'center',
                                              gap: '4px',
                                            }}
                                          >
                                            {$for(v, v.pv?.dots, 'd', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  aria-label={v.d?.al}
                                                  onClick={v.d?.go}
                                                  style={$css(
                                                    `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                  )}
                                                />
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}{' '}
                                      {v.pv?.notZma ? (
                                        <>
                                          <div
                                            style={{
                                              position: 'absolute',
                                              top: '34px',
                                              left: '12px',
                                              right: '12px',
                                              display: 'flex',
                                              justifyContent: 'space-between',
                                            }}
                                          >
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '10px',
                                                background: '#fff',
                                                color: '#1a1a2e',
                                                boxShadow: '0 2px 8px rgba(0,0,0,.18)',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="arrow-left" />
                                            </span>
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '10px',
                                                background: '#fff',
                                                color: '#1a1a2e',
                                                boxShadow: '0 2px 8px rgba(0,0,0,.18)',
                                              }}
                                            >
                                              <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              >
                                                <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                <path d="M16 6l-4-4-4 4" />
                                                <path d="M12 2v13" />
                                              </svg>
                                            </span>
                                          </div>
                                        </>
                                      ) : null}{' '}
                                      <span
                                        style={{
                                          position: 'absolute',
                                          left: '14px',
                                          bottom: '12px',
                                          width: '68px',
                                          height: '68px',
                                          borderRadius: '14px',
                                          background: '#fff',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          overflow: 'hidden',
                                          boxShadow: '0 4px 14px rgba(0,0,0,.2)',
                                        }}
                                      >
                                        {v.pv?.hasLogo ? (
                                          <>
                                            <img
                                              src={v.pv?.logo}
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
                                        {v.pv?.noLogo ? (
                                          <>
                                            <span style={{ fontSize: '20px', fontWeight: '700', color: '#6b2bd9' }}>
                                              {$t(v.pv?.ini)}
                                            </span>
                                          </>
                                        ) : null}
                                      </span>{' '}
                                    </div>{' '}
                                    <div
                                      style={{
                                        padding: '14px 14px 4px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px',
                                      }}
                                    >
                                      {' '}
                                      <span
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '6px',
                                          fontSize: '21px',
                                          lineHeight: '28px',
                                          fontWeight: '700',
                                          overflowWrap: 'anywhere',
                                        }}
                                      >
                                        {$t(v.pv?.name)}
                                        <Ext $c={DS.Icon} name="chevron-right" />
                                      </span>{' '}
                                      <span
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '8px',
                                          fontSize: '13px',
                                          color: '#4a4a5e',
                                        }}
                                      >
                                        {$t(v.pv?.chip)}
                                        <button
                                          type="button"
                                          onClick={v.pv?.goLocs}
                                          style={{
                                            border: 'none',
                                            background: 'none',
                                            padding: '0',
                                            font: 'inherit',
                                            fontSize: '13px',
                                            color: '#6b6b80',
                                            textDecoration: 'underline',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          {'Danh sách'}
                                        </button>
                                      </span>{' '}
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                        <span
                                          style={{
                                            height: '32px',
                                            padding: '0 14px',
                                            borderRadius: '999px',
                                            border: '1px solid #cfcfdc',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            fontSize: '13px',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {'Chỉ đường'}
                                        </span>
                                        <span
                                          style={{
                                            height: '32px',
                                            padding: '0 14px',
                                            borderRadius: '999px',
                                            border: '1px solid #cfcfdc',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            fontSize: '13px',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {'Gọi điện'}
                                        </span>
                                      </div>{' '}
                                    </div>{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              <div
                                role="tablist"
                                aria-label="Brand preview sections"
                                style={{ display: 'flex', marginTop: '14px', borderBottom: '1px solid #ececf2' }}
                              >
                                {$for(v, v.pv?.tabs, 't', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="tab"
                                      aria-selected={v.t?.sel}
                                      onClick={v.t?.go}
                                      style={$css(
                                        `flex:1;height:44px;border:none;background:none;font:inherit;font-size:13px;font-weight:${v.t?.fw ?? ''};color:${v.t?.fg ?? ''};border-bottom:2px solid ${v.t?.bd ?? ''};margin-bottom:-1px;cursor:pointer`,
                                      )}
                                    >
                                      {$t(v.t?.l)}
                                    </button>
                                  </>
                                ))}
                              </div>{' '}
                              {v.pv?.isVC ? (
                                <>
                                  <div
                                    data-ds-new="Layout 1: listing quà và ưu đãi dạng thẻ ticket cuộn ngang (16/12/2026)"
                                    style={{
                                      padding: '16px 16px 28px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '12px',
                                    }}
                                  >
                                    {v.pv?.hasRw ? (
                                      <>
                                        <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '700' }}>
                                          {'Quà đổi'}
                                        </span>
                                        <div
                                          style={{
                                            display: 'flex',
                                            gap: '8px',
                                            overflowX: 'auto',
                                            scrollbarWidth: 'none',
                                            MsOverflowStyle: 'none',
                                            scrollSnapType: 'x proximity',
                                            scrollPaddingLeft: '16px',
                                            margin: '0 -16px',
                                            padding: '2px 16px 4px',
                                          }}
                                        >
                                          {$for(v, v.pv?.rw, 'r', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  flex: 'none',
                                                  width: '116px',
                                                  scrollSnapAlign: 'start',
                                                  position: 'relative',
                                                  border: '1px solid #e6e6ee',
                                                  borderRadius: '14px',
                                                  background: '#fff',
                                                  padding: '6px 6px 8px',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '8px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    position: 'relative',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    height: '100px',
                                                    borderRadius: '10px',
                                                    background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                                    fontSize: '22px',
                                                    fontWeight: '700',
                                                    color: '#6b2bd9',
                                                  }}
                                                >
                                                  {$t(v.pv?.ini)}
                                                </span>
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    left: '-6px',
                                                    top: '112px',
                                                    width: '10px',
                                                    height: '10px',
                                                    borderRadius: '999px',
                                                    background: '#fff',
                                                    border: '1px solid #e6e6ee',
                                                    clipPath: 'inset(0 0 0 50%)',
                                                  }}
                                                />
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    right: '-6px',
                                                    top: '112px',
                                                    width: '10px',
                                                    height: '10px',
                                                    borderRadius: '999px',
                                                    background: '#fff',
                                                    border: '1px solid #e6e6ee',
                                                    clipPath: 'inset(0 50% 0 0)',
                                                  }}
                                                />
                                                <span
                                                  style={{
                                                    padding: '0 2px',
                                                    fontSize: '12.5px',
                                                    lineHeight: '17px',
                                                    fontWeight: '600',
                                                    display: '-webkit-box',
                                                    WebkitBoxOrient: 'vertical',
                                                    WebkitLineClamp: '2',
                                                    overflow: 'hidden',
                                                    minHeight: '34px',
                                                  }}
                                                >
                                                  {$t(v.r?.name)}
                                                </span>
                                                <span
                                                  style={{
                                                    padding: '0 2px',
                                                    fontSize: '12.5px',
                                                    lineHeight: '16px',
                                                    fontWeight: '700',
                                                    color: '#6b2bd9',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {$t(v.r?.cost)}
                                                </span>
                                              </div>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                    {v.pv?.hasOf ? (
                                      <>
                                        <span
                                          style={{
                                            fontSize: '16px',
                                            lineHeight: '22px',
                                            fontWeight: '700',
                                            marginTop: '4px',
                                          }}
                                        >
                                          {'Ưu đãi'}
                                        </span>
                                        <div
                                          style={{
                                            display: 'flex',
                                            gap: '8px',
                                            overflowX: 'auto',
                                            scrollbarWidth: 'none',
                                            MsOverflowStyle: 'none',
                                            scrollSnapType: 'x proximity',
                                            scrollPaddingLeft: '16px',
                                            margin: '0 -16px',
                                            padding: '2px 16px 4px',
                                          }}
                                        >
                                          {$for(v, v.pv?.of, 'o', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  flex: 'none',
                                                  width: '116px',
                                                  scrollSnapAlign: 'start',
                                                  position: 'relative',
                                                  border: '1px solid #e6e6ee',
                                                  borderRadius: '14px',
                                                  background: '#fff',
                                                  padding: '6px 6px 8px',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '8px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    position: 'relative',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    height: '100px',
                                                    borderRadius: '10px',
                                                    background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                                    fontSize: '22px',
                                                    fontWeight: '700',
                                                    color: '#6b2bd9',
                                                  }}
                                                >
                                                  {$t(v.pv?.ini)}
                                                </span>
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    left: '-6px',
                                                    top: '112px',
                                                    width: '10px',
                                                    height: '10px',
                                                    borderRadius: '999px',
                                                    background: '#fff',
                                                    border: '1px solid #e6e6ee',
                                                    clipPath: 'inset(0 0 0 50%)',
                                                  }}
                                                />
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    right: '-6px',
                                                    top: '112px',
                                                    width: '10px',
                                                    height: '10px',
                                                    borderRadius: '999px',
                                                    background: '#fff',
                                                    border: '1px solid #e6e6ee',
                                                    clipPath: 'inset(0 50% 0 0)',
                                                  }}
                                                />
                                                <span
                                                  style={{
                                                    padding: '0 2px',
                                                    fontSize: '12.5px',
                                                    lineHeight: '17px',
                                                    fontWeight: '600',
                                                    display: '-webkit-box',
                                                    WebkitBoxOrient: 'vertical',
                                                    WebkitLineClamp: '2',
                                                    overflow: 'hidden',
                                                    minHeight: '34px',
                                                  }}
                                                >
                                                  {$t(v.o?.name)}
                                                </span>
                                                <span
                                                  style={{
                                                    padding: '0 2px',
                                                    fontSize: '12.5px',
                                                    lineHeight: '16px',
                                                    fontWeight: '700',
                                                    color: '#6b2bd9',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {$t(v.o?.benefit)}
                                                </span>
                                              </div>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                    {v.pv?.noV ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '28px 12px',
                                            border: '1px dashed #d9d9e3',
                                            borderRadius: '14px',
                                            textAlign: 'center',
                                            fontSize: '13px',
                                            color: '#6b6b80',
                                          }}
                                        >
                                          {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                        </div>
                                      </>
                                    ) : null}
                                  </div>
                                </>
                              ) : null}{' '}
                              {v.pv?.isVA ? (
                                <>
                                  <div
                                    style={{
                                      padding: '16px 14px 28px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '12px',
                                    }}
                                  >
                                    {' '}
                                    {v.pv?.hasRw ? (
                                      <>
                                        <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '700' }}>
                                          {'Quà đổi'}
                                        </span>
                                        {$for(v, v.pv?.rw, 'r', (v) => (
                                          <>
                                            <div
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                gap: '10px',
                                                padding: '12px',
                                                border: '1px solid #ececf2',
                                                borderRadius: '14px',
                                              }}
                                            >
                                              <span
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '2px',
                                                }}
                                              >
                                                <span
                                                  style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}
                                                >
                                                  {$t(v.r?.name)}
                                                </span>
                                                <span style={{ fontSize: '12px', color: '#6b6b80' }}>
                                                  {$t(v.r?.type)}
                                                </span>
                                              </span>
                                              <span
                                                style={{
                                                  flex: 'none',
                                                  fontSize: '13px',
                                                  fontWeight: '700',
                                                  color: '#6b2bd9',
                                                }}
                                              >
                                                {$t(v.r?.cost)}
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                      </>
                                    ) : null}{' '}
                                    {v.pv?.hasOf ? (
                                      <>
                                        <span
                                          style={{
                                            fontSize: '16px',
                                            lineHeight: '22px',
                                            fontWeight: '700',
                                            marginTop: '4px',
                                          }}
                                        >
                                          {'Ưu đãi'}
                                        </span>
                                        {$for(v, v.pv?.of, 'o', (v) => (
                                          <>
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '2px',
                                                padding: '12px',
                                                border: '1px solid #ececf2',
                                                borderRadius: '14px',
                                              }}
                                            >
                                              <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '600' }}>
                                                {$t(v.o?.name)}
                                              </span>
                                              <span style={{ fontSize: '12px', color: '#6b2bd9', fontWeight: '600' }}>
                                                {$t(v.o?.benefit)}
                                              </span>
                                              <span style={{ fontSize: '12px', color: '#6b6b80' }}>
                                                <>
                                                  {'HSD: '}
                                                  {$t(v.o?.valid)}
                                                </>
                                              </span>
                                            </div>
                                          </>
                                        ))}
                                      </>
                                    ) : null}{' '}
                                    {v.pv?.noV ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '28px 12px',
                                            border: '1px dashed #d9d9e3',
                                            borderRadius: '14px',
                                            textAlign: 'center',
                                            fontSize: '13px',
                                            color: '#6b6b80',
                                          }}
                                        >
                                          {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              {v.pv?.isVB ? (
                                <>
                                  <div
                                    style={{
                                      padding: '16px 14px 28px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '12px',
                                    }}
                                  >
                                    {' '}
                                    <div
                                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                                    >
                                      <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '700' }}>
                                        {'Voucher thương hiệu'}
                                      </span>
                                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#2f6df0' }}>
                                        {'Tất cả'}
                                      </span>
                                    </div>{' '}
                                    {$for(v, v.pv?.vb, 'v', (v) => (
                                      <>
                                        <div
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            padding: '10px',
                                            border: '1px solid #e3e3ec',
                                            borderRadius: '14px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              flex: 'none',
                                              width: '60px',
                                              height: '60px',
                                              borderRadius: '10px',
                                              background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              fontSize: '18px',
                                              fontWeight: '700',
                                              color: '#6b2bd9',
                                              borderRight: '1px dashed #cfcfdc',
                                            }}
                                          >
                                            {$t(v.pv?.ini)}
                                          </span>
                                          <span
                                            style={{
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '3px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '500' }}>
                                              {$t(v.v?.name)}
                                            </span>
                                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#6b2bd9' }}>
                                              {$t(v.v?.price)}
                                            </span>
                                          </span>
                                        </div>
                                      </>
                                    ))}{' '}
                                    {v.pv?.noV ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '28px 12px',
                                            border: '1px dashed #d9d9e3',
                                            borderRadius: '14px',
                                            textAlign: 'center',
                                            fontSize: '13px',
                                            color: '#6b6b80',
                                          }}
                                        >
                                          {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              {v.pv?.isL ? (
                                <>
                                  <div
                                    style={{
                                      padding: '16px 14px 28px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '12px',
                                    }}
                                  >
                                    {' '}
                                    <div
                                      style={{
                                        display: 'flex',
                                        gap: '10px',
                                        padding: '12px',
                                        borderRadius: '14px',
                                        background: '#eaf3fd',
                                        fontSize: '12px',
                                        lineHeight: '18px',
                                        color: '#4a5a70',
                                      }}
                                    >
                                      <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                      >
                                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                        <circle cx="12" cy="10" r="3" />
                                      </svg>
                                      <span>
                                        {
                                          'Mỗi voucher có thể có địa điểm áp dụng riêng. Bấm vào voucher bạn muốn đổi để xem địa điểm áp dụng.'
                                        }
                                      </span>
                                    </div>{' '}
                                    <div
                                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                                    >
                                      <span style={{ fontSize: '16px', fontWeight: '700' }}>{'Địa điểm'}</span>
                                      <span style={{ fontSize: '12px', color: '#6b6b80' }}>{$t(v.pv?.locCount)}</span>
                                    </div>{' '}
                                    {$for(v, v.pv?.locs, 'l', (v) => (
                                      <>
                                        <div
                                          style={{
                                            display: 'flex',
                                            gap: '10px',
                                            padding: '10px 0',
                                            borderBottom: '1px solid #ececf2',
                                          }}
                                        >
                                          <span style={{ flex: 'none', display: 'flex', color: '#6b6b80' }}>
                                            <svg
                                              width="18"
                                              height="18"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                            >
                                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                              <circle cx="12" cy="10" r="3" />
                                            </svg>
                                          </span>
                                          <span
                                            style={{
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                            }}
                                          >
                                            <span style={{ fontSize: '13px', fontWeight: '600' }}>{$t(v.l?.name)}</span>
                                            <span style={{ fontSize: '12px', lineHeight: '17px', color: '#6b6b80' }}>
                                              {$t(v.l?.addr)}
                                            </span>
                                          </span>
                                        </div>
                                      </>
                                    ))}{' '}
                                    {v.pv?.noLocs ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '24px 12px',
                                            border: '1px dashed #d9d9e3',
                                            borderRadius: '14px',
                                            textAlign: 'center',
                                            fontSize: '13px',
                                            color: '#6b6b80',
                                          }}
                                        >
                                          {$t(v.pv?.noLocT)}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              {v.pv?.isA ? (
                                <>
                                  <div
                                    style={{
                                      padding: '16px 14px 28px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                    }}
                                  >
                                    <span style={{ fontSize: '16px', fontWeight: '700' }}>
                                      {'Thông tin thương hiệu'}
                                    </span>
                                    <p
                                      style={$css(
                                        `margin:0;font-size:14px;line-height:22px;color:${v.pv?.aboutFg ?? ''};white-space:pre-line`,
                                      )}
                                    >
                                      {$t(v.pv?.about)}
                                    </p>
                                  </div>
                                </>
                              ) : null}{' '}
                            </div>{' '}
                          </div>{' '}
                        </div>{' '}
                        <span style={{ fontSize: '12px', lineHeight: '18px', color: 'var(--muted-foreground)' }}>
                          {'Giờ mở cửa và hashtag là dữ liệu mẫu, chưa có trường nhập trong brand.'}
                        </span>{' '}
                      </aside>
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            {v.mf?.show ? (
              <>
                <div
                  data-slot="sheet-overlay"
                  onClick={v.mf?.close}
                  style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
                />
                <aside
                  data-side="right"
                  data-slot="sheet-content"
                  data-ub-drawer="md"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="mf-t"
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
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '24px 28px 20px' }}
                  >
                    <div style={{ flex: '1', minWidth: '0' }}>
                      <span
                        id="mf-t"
                        style={{ fontSize: '22px', lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.02em' }}
                      >
                        {$t(v.mf?.title)}
                      </span>
                    </div>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="ghost"
                      aria-label="Close"
                      title="Close"
                      onClick={v.mf?.close}
                      style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="x" />
                    </button>
                  </div>{' '}
                  <div
                    style={{
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      overflowX: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                      padding: '24px 28px',
                    }}
                  >
                    {' '}
                    {v.mf?.isForm ? (
                      <>
                        {' '}
                        <div style={$css(v.mf?.frA)}>
                          {v.mf?.s3 ? (
                            <>
                              <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                {'Merchant information'}
                              </span>
                            </>
                          ) : null}{' '}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                              gap: '16px',
                            }}
                          >
                            {' '}
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                {'Merchant code'}
                                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                  {'*'}
                                </span>
                              </span>
                              <input
                                data-slot="input"
                                type="text"
                                value={$val(v.mf?.f?.code)}
                                onChange={v.mf?.set?.code}
                                aria-invalid={v.mf?.e?.code?.inv}
                                placeholder="e.g. SBUX-VN"
                                style={{
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px',
                                  boxSizing: 'border-box',
                                  background: 'var(--background)',
                                  color: 'var(--foreground)',
                                  border: '1px solid var(--input, var(--border))',
                                  fontSize: '14px',
                                  fontFamily: 'var(--font-mono)',
                                }}
                              />
                              {v.mf?.e?.code?.has ? (
                                <>
                                  <span
                                    role="alert"
                                    style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                  >
                                    {$t(v.mf?.e?.code?.text)}
                                  </span>
                                </>
                              ) : null}
                            </label>{' '}
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                {'Merchant name'}
                                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                  {'*'}
                                </span>
                              </span>
                              <input
                                data-slot="input"
                                type="text"
                                value={$val(v.mf?.f?.name)}
                                onChange={v.mf?.set?.name}
                                aria-invalid={v.mf?.e?.name?.inv}
                                placeholder="e.g. Starbucks Vietnam"
                                style={{
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px',
                                  boxSizing: 'border-box',
                                  background: 'var(--background)',
                                  color: 'var(--foreground)',
                                  border: '1px solid var(--input, var(--border))',
                                  fontSize: '14px',
                                }}
                              />
                              {v.mf?.e?.name?.has ? (
                                <>
                                  <span
                                    role="alert"
                                    style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                  >
                                    {$t(v.mf?.e?.name?.text)}
                                  </span>
                                </>
                              ) : null}
                            </label>{' '}
                          </div>{' '}
                          {v.mNotS3 ? (
                            <>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <span id="mf-st" style={{ fontSize: '13px', fontWeight: '500' }}>
                                  {'Status'}
                                </span>
                                <div
                                  role="radiogroup"
                                  aria-labelledby="mf-st"
                                  style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                                >
                                  {$for(v, v.mf?.statuses, 'o', (v) => (
                                    <>
                                      <button
                                        type="button"
                                        role="radio"
                                        aria-checked={v.o?.on}
                                        data-info-tip={v.o?.tip}
                                        onClick={v.o?.pick}
                                        style={$css(
                                          `height:40px;padding:0 18px;border-radius:999px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer`,
                                        )}
                                      >
                                        {$t(v.o?.l)}
                                      </button>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </>
                          ) : null}{' '}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '12px',
                              }}
                            >
                              <label htmlFor="mf-det" style={{ fontSize: '13px', fontWeight: '500' }}>
                                {'Merchant details'}
                              </label>
                              <div
                                data-variant="default"
                                data-slot="tabs-list"
                                role="tablist"
                                aria-label="Details language"
                                style={{
                                  display: 'flex',
                                  gap: '2px',
                                  padding: '3px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                }}
                              >
                                {$for(v, v.mf?.langs, 't', (v) => (
                                  <>
                                    <button
                                      data-state={v.t?.st}
                                      data-slot="tabs-trigger"
                                      type="button"
                                      role="tab"
                                      aria-selected={v.t?.sel}
                                      onClick={v.t?.go}
                                      style={$css(
                                        `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                      )}
                                    >
                                      {$t(v.t?.l)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>
                            <textarea
                              id="mf-det"
                              value={$val(v.mf?.det)}
                              onChange={v.mf?.setDet}
                              rows="4"
                              placeholder={v.mf?.detPh}
                              style={{
                                minHeight: '104px',
                                borderRadius: '16px',
                                padding: '12px 16px',
                                boxSizing: 'border-box',
                                background: 'var(--background)',
                                color: 'var(--foreground)',
                                border: '1px solid var(--input, var(--border))',
                                fontSize: '14px',
                                lineHeight: '20px',
                                resize: 'vertical',
                              }}
                            />
                          </div>{' '}
                        </div>{' '}
                        <div style={$css(v.mf?.frA)}>
                          {v.mf?.s3 ? (
                            <>
                              <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>{'Logo'}</span>
                            </>
                          ) : null}{' '}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                            <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                              {'Logo'}
                              <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                {'*'}
                              </span>
                            </span>{' '}
                            {v.mf?.logo?.has ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px',
                                    borderRadius: '16px',
                                    border: '1px solid var(--border)',
                                  }}
                                >
                                  <img
                                    src={v.mf?.logo?.src}
                                    alt="Logo preview"
                                    style={{
                                      width: '56px',
                                      height: '56px',
                                      flex: 'none',
                                      borderRadius: '14px',
                                      objectFit: 'contain',
                                      background: '#fff',
                                      border: '1px solid var(--border)',
                                    }}
                                  />
                                  <span
                                    style={{
                                      flex: '1',
                                      minWidth: '0',
                                      fontSize: '13px',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    {$t(v.mf?.logo?.name)}
                                  </span>
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="ghost"
                                    aria-label="Remove logo"
                                    title="Remove logo"
                                    onClick={v.mf?.logo?.clear}
                                    style={{
                                      width: '32px',
                                      height: '32px',
                                      padding: '0',
                                      borderRadius: '999px',
                                      flex: 'none',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="trash-2" />
                                  </button>
                                </div>
                              </>
                            ) : null}{' '}
                            {v.mf?.logo?.none ? (
                              <>
                                <label
                                  className="mm-drop"
                                  style={$css(
                                    `position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:120px;padding:16px;box-sizing:border-box;border-radius:16px;border:1px dashed ${v.mf?.logo?.bd ?? ''};background:var(--background);text-align:center;cursor:pointer`,
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                  >
                                    <Ext $c={DS.Icon} name="upload" />
                                  </span>
                                  <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                    {'Click or drop an image'}
                                  </span>
                                  <span
                                    style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--muted-foreground)' }}
                                  >
                                    {'Square PNG or JPG · up to 2 MB'}
                                  </span>
                                  <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                    aria-label="Upload logo"
                                    onChange={v.mf?.logo?.pick}
                                    style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                                  />
                                </label>
                              </>
                            ) : null}{' '}
                            {v.mf?.logo?.err ? (
                              <>
                                <span
                                  role="alert"
                                  style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                >
                                  {$t(v.mf?.logo?.errT)}
                                </span>
                              </>
                            ) : null}
                          </div>{' '}
                        </div>{' '}
                        {v.mf?.isEdit ? (
                          <>
                            <div style={$css(v.mf?.frA)}>
                              {v.mf?.s3 ? (
                                <>
                                  <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                    {'Banner'}
                                  </span>
                                </>
                              ) : null}{' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <span>{'Banner images'}</span>
                                  <span
                                    style={{
                                      fontSize: '12px',
                                      fontWeight: '400',
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.mf?.bn?.count)}
                                  </span>
                                </span>{' '}
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))',
                                    gap: '10px',
                                  }}
                                >
                                  {' '}
                                  {$for(v, v.mf?.bn?.items, 'im', (v) => (
                                    <>
                                      <div
                                        style={{
                                          position: 'relative',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '6px',
                                          padding: '8px',
                                          borderRadius: '14px',
                                          border: '1px solid var(--border)',
                                          background: 'var(--card)',
                                        }}
                                      >
                                        {' '}
                                        <div style={{ position: 'relative' }}>
                                          <img
                                            src={v.im?.src}
                                            alt={v.im?.alt}
                                            style={{
                                              width: '100%',
                                              aspectRatio: '5/2',
                                              borderRadius: '10px',
                                              objectFit: 'cover',
                                              background: 'var(--muted)',
                                            }}
                                          />
                                          <span
                                            style={{
                                              position: 'absolute',
                                              left: '6px',
                                              top: '6px',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              height: '20px',
                                              padding: '0 8px',
                                              borderRadius: '999px',
                                              fontSize: '11px',
                                              fontWeight: '600',
                                              background: 'rgba(20,10,40,.7)',
                                              color: '#fff',
                                            }}
                                          >
                                            {$t(v.im?.tag)}
                                          </span>
                                        </div>{' '}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                          <span
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              fontSize: '12px',
                                              overflow: 'hidden',
                                              textOverflow: 'ellipsis',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {$t(v.im?.name)}
                                          </span>{' '}
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="ghost"
                                            aria-label={v.im?.lblL}
                                            title="Move earlier"
                                            onClick={v.im?.left}
                                            disabled={v.im?.isFirst}
                                            style={{
                                              width: '28px',
                                              height: '28px',
                                              padding: '0',
                                              borderRadius: '999px',
                                              flex: 'none',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="arrow-left" />
                                          </button>{' '}
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="ghost"
                                            aria-label={v.im?.lblR}
                                            title="Move later"
                                            onClick={v.im?.right}
                                            disabled={v.im?.isLast}
                                            style={{
                                              width: '28px',
                                              height: '28px',
                                              padding: '0',
                                              borderRadius: '999px',
                                              flex: 'none',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="arrow-right" />
                                          </button>{' '}
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="ghost"
                                            aria-label={v.im?.lblD}
                                            title="Remove"
                                            onClick={v.im?.del}
                                            style={{
                                              width: '28px',
                                              height: '28px',
                                              padding: '0',
                                              borderRadius: '999px',
                                              flex: 'none',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="trash-2" />
                                          </button>
                                        </div>{' '}
                                      </div>
                                    </>
                                  ))}{' '}
                                  {v.mf?.bn?.canAdd ? (
                                    <>
                                      <label
                                        className="mm-drop"
                                        style={$css(
                                          `position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:${v.mf?.bn?.addH ?? ''};padding:16px;box-sizing:border-box;border-radius:14px;border:1px dashed var(--border);background:var(--background);text-align:center;cursor:pointer`,
                                        )}
                                      >
                                        <span
                                          aria-hidden="true"
                                          style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                        >
                                          <Ext $c={DS.Icon} name="image" />
                                        </span>
                                        <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                          {$t(v.mf?.bn?.addL)}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {'1500 × 600 px (5:2) · up to 10 MB each'}
                                        </span>
                                        <input
                                          type="file"
                                          multiple={true}
                                          accept="image/png,image/jpeg,image/webp"
                                          aria-label="Upload banner images"
                                          onChange={v.mf?.bn?.pick}
                                          style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                                        />
                                      </label>
                                    </>
                                  ) : null}{' '}
                                </div>{' '}
                                <span
                                  style={{ fontSize: '12px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                >
                                  {
                                    'Up to 5 images. They play as a slide on the consumer app, in this order. The first image is the cover.'
                                  }
                                </span>{' '}
                                {v.mf?.bn?.err ? (
                                  <>
                                    <span
                                      role="alert"
                                      style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                    >
                                      {$t(v.mf?.bn?.errT)}
                                    </span>
                                  </>
                                ) : null}
                              </div>{' '}
                            </div>
                          </>
                        ) : null}{' '}
                        {v.mf?.isNew ? (
                          <>
                            <div style={$css(v.mf?.brW)}>
                              {v.mf?.s3 ? (
                                <>
                                  <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                    {'Brands'}
                                  </span>
                                </>
                              ) : null}
                              <div style={$css(v.mf?.brT)}>
                                <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{'Auto-create brand'}</span>
                                  <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                    {
                                      "On: brand 1 uses the merchant's info. Off: add brands later on the merchant page."
                                    }
                                  </span>
                                </span>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={v.mf?.autoOn}
                                  onClick={v.mf?.toggleAuto}
                                  style={$css(
                                    `flex:none;width:40px;height:24px;border-radius:999px;border:none;padding:2px;background:${v.mf?.swBg ?? ''};cursor:pointer;display:flex;justify-content:${v.mf?.swJ ?? ''}`,
                                  )}
                                >
                                  <span
                                    style={{
                                      width: '20px',
                                      height: '20px',
                                      borderRadius: '999px',
                                      background: '#fff',
                                      boxShadow: '0 1px 2px rgba(0,0,0,.2)',
                                    }}
                                  />
                                </button>
                              </div>
                              {v.mf?.autoShow ? (
                                <>
                                  {$for(v, v.mf?.brs, 'b', (v) => (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                          padding: '16px',
                                          borderRadius: '16px',
                                          background: 'var(--muted)',
                                        }}
                                      >
                                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                                          <span
                                            style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '2px' }}
                                          >
                                            <span style={{ fontSize: '15px', fontWeight: '600' }}>
                                              {$t(v.b?.label)}
                                            </span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {$t(v.b?.sub)}
                                            </span>
                                          </span>
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '6px',
                                              height: '24px',
                                              padding: '0 10px',
                                              borderRadius: '999px',
                                              fontSize: '12px',
                                              fontWeight: '500',
                                              background: 'var(--status-info-bg)',
                                              color: 'var(--status-info-fg)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                width: '6px',
                                                height: '6px',
                                                borderRadius: '999px',
                                                background: 'var(--status-info-dot)',
                                              }}
                                            />
                                            {'Pending creation'}
                                          </span>
                                          {v.b?.canRm ? (
                                            <>
                                              <button
                                                type="button"
                                                onClick={v.b?.rm}
                                                aria-label="Remove brand"
                                                data-slot="button"
                                                data-variant="ghost"
                                                style={{
                                                  width: '28px',
                                                  height: '28px',
                                                  padding: '0',
                                                  borderRadius: '999px',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="x" />
                                              </button>
                                            </>
                                          ) : null}
                                        </div>
                                        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Brand name'}</span>
                                          <input
                                            type="text"
                                            value={$val(v.b?.name)}
                                            onChange={v.b?.setName}
                                            placeholder={v.b?.ph}
                                            style={$css(
                                              `height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid var(--input, var(--border));font-size:14px;width:100%;border-color:${v.b?.bd ?? ''}`,
                                            )}
                                          />
                                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                            {$t(v.b?.hint)}
                                          </span>
                                          {v.b?.hasErr ? (
                                            <>
                                              <span
                                                role="alert"
                                                style={{
                                                  fontSize: '12px',
                                                  lineHeight: '16px',
                                                  color: 'var(--destructive)',
                                                }}
                                              >
                                                {$t(v.b?.err)}
                                              </span>
                                            </>
                                          ) : null}
                                        </label>
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))',
                                            gap: '12px',
                                          }}
                                        >
                                          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {'Brand code'}
                                            </span>
                                            <span
                                              style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '14px',
                                                fontWeight: '500',
                                              }}
                                            >
                                              {$t(v.b?.codeT)}
                                            </span>
                                          </span>
                                          <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {'Logo & details'}
                                            </span>
                                            <span style={{ fontSize: '14px' }}>{$t(v.b?.inherit)}</span>
                                          </span>
                                          <label
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                              minWidth: '0',
                                            }}
                                          >
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {'Sales channel'}
                                            </span>
                                            <span style={{ position: 'relative', display: 'flex' }}>
                                              <select
                                                data-slot="native-select"
                                                value={$val(v.b?.ch)}
                                                onChange={v.b?.setCh}
                                                style={{
                                                  height: '36px',
                                                  borderRadius: '999px',
                                                  padding: '0 16px',
                                                  boxSizing: 'border-box',
                                                  background: 'var(--background)',
                                                  color: 'var(--foreground)',
                                                  border: '1px solid var(--input, var(--border))',
                                                  fontSize: '14px',
                                                  width: '100%',
                                                  paddingRight: '36px',
                                                  appearance: 'none',
                                                  WebkitAppearance: 'none',
                                                  cursor: 'pointer',
                                                }}
                                              >
                                                <option value="Offline">{'Offline'}</option>
                                                <option value="Online">{'Online'}</option>
                                                <option value="Omnichannel">{'Omnichannel'}</option>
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
                                          </label>
                                        </div>
                                      </div>
                                    </>
                                  ))}
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="outline"
                                    onClick={v.mf?.addBr}
                                    style={{
                                      alignSelf: 'flex-start',
                                      height: '36px',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      gap: '6px',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="plus" />
                                    {'Add brand'}
                                  </button>
                                </>
                              ) : null}
                            </div>
                          </>
                        ) : null}{' '}
                      </>
                    ) : null}{' '}
                    {v.mf?.isReview ? (
                      <>
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Review and confirm'}</span>
                          <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                            {$t(v.mf?.reviewSub)}
                          </span>
                        </div>{' '}
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                            padding: '12px 16px',
                            borderRadius: '14px',
                            background: 'var(--muted)',
                          }}
                        >
                          {$for(v, v.mf?.review, 'r', (v) => (
                            <>
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'baseline',
                                  gap: '16px',
                                  padding: '6px 0',
                                  fontSize: '14px',
                                  lineHeight: '20px',
                                }}
                              >
                                <span style={{ flex: 'none', color: 'var(--muted-foreground)' }}>{$t(v.r?.k)}</span>
                                <span
                                  style={$css(
                                    `min-width:0;text-align:right;font-weight:${v.r?.fw ?? ''};color:${v.r?.c ?? ''};overflow-wrap:anywhere`,
                                  )}
                                >
                                  {$t(v.r?.v)}
                                </span>
                              </div>
                            </>
                          ))}
                        </div>{' '}
                      </>
                    ) : null}{' '}
                  </div>{' '}
                  <div
                    data-ub-dw-foot=""
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '10px',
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
                      onClick={v.mf?.back}
                      style={{ height: '44px', borderRadius: '999px', padding: '0 20px' }}
                    >
                      {$t(v.mf?.backL)}
                    </button>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="default"
                      onClick={v.mf?.next}
                      style={{ height: '44px', borderRadius: '999px', padding: '0 24px' }}
                    >
                      {$t(v.mf?.nextL)}
                    </button>
                  </div>
                </aside>
              </>
            ) : null}
            {v.bf?.show ? (
              <>
                <div
                  data-slot="sheet-overlay"
                  onClick={v.bf?.close}
                  style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
                />
                <aside
                  data-side="right"
                  data-slot="sheet-content"
                  data-ub-drawer="md"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="bf-t"
                  style={$css(
                    `position:fixed;z-index:71;top:12px;right:12px;bottom:12px;width:${v.bf?.dw ?? ''};display:flex;flex-direction:column;border-radius:28px;background:var(--background,#FFFFFF);border:1px solid var(--border);color:var(--foreground);box-shadow:var(--shadow-lg);overflow:hidden;max-width:none;height:auto;gap:0;border-left:1px solid var(--border)`,
                  )}
                >
                  {' '}
                  <div
                    data-ub-dw-head=""
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '24px 28px 20px' }}
                  >
                    <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                        <span
                          id="bf-t"
                          style={{ fontSize: '22px', lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.02em' }}
                        >
                          {$t(v.bf?.title)}
                        </span>
                        {v.bf?.merTip ? (
                          <>
                            <span
                              data-ub-dw-tip=""
                              data-info-tip={`Merchant: ${v.bf?.merchant ?? ''}`}
                              tabindex="0"
                              role="img"
                              aria-label={`Merchant: ${v.bf?.merchant ?? ''}`}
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
                          </>
                        ) : null}
                      </span>
                    </div>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="ghost"
                      aria-label="Close"
                      title="Close"
                      onClick={v.bf?.close}
                      style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="x" />
                    </button>
                  </div>
                  {v.bf?.s3 ? (
                    <>
                      <div
                        style={{
                          flex: 'none',
                          width: '100%',
                          overflowX: 'auto',
                          padding: '4px 28px 4px',
                          boxSizing: 'border-box',
                        }}
                      >
                        <ol
                          data-slot="stepper"
                          data-orientation="horizontal"
                          aria-label="Brand steps"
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
                          {$for(v, v.bf?.steps, 't', (v) => (
                            <>
                              <li
                                data-slot="stepper-item"
                                data-state={v.t?.state}
                                style={$css(
                                  `display:flex;align-items:center;gap:12px;min-width:0;flex:${v.t?.flex ?? ''}`,
                                )}
                              >
                                <button
                                  type="button"
                                  data-slot="stepper-trigger"
                                  aria-current={v.t?.cur}
                                  onClick={v.t?.go}
                                  style={{ flex: 'none', whiteSpace: 'nowrap' }}
                                >
                                  <span data-slot="stepper-indicator">
                                    {v.t?.done ? (
                                      <>
                                        <Ext $c={DS.Icon} name="check" />
                                      </>
                                    ) : null}
                                    {v.t?.notDone ? <>{$t(v.t?.n)}</> : null}
                                  </span>
                                  <span data-slot="stepper-title">{$t(v.t?.l)}</span>
                                </button>
                                {v.t?.sep ? (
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
                      </div>
                    </>
                  ) : null}{' '}
                  <div
                    style={{
                      flex: '1',
                      minHeight: '0',
                      overflowY: 'auto',
                      overflowX: 'hidden',
                      padding: '20px 28px 24px',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '24px' }}>
                      <div
                        style={{
                          flex: '1 1 380px',
                          minWidth: '0',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '20px',
                        }}
                      >
                        {' '}
                        {v.bf?.isForm ? (
                          <>
                            {' '}
                            {v.bf?.s3 ? (
                              <>
                                <section
                                  aria-label="Synced from LoyalCore"
                                  data-ds-new="MVP: thông tin merchant / brand / điểm bán do LoyalCore đồng bộ, chỉ đọc. Client Admin chỉ chỉnh giới thiệu, ảnh bìa, bố cục."
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    background: 'var(--muted)',
                                  }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                    {v.bf?.logo?.has ? (
                                      <>
                                        <img
                                          src={v.bf?.logo?.src}
                                          alt=""
                                          style={{
                                            flex: 'none',
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '12px',
                                            objectFit: 'cover',
                                            background: '#fff',
                                            border: '1px solid var(--border)',
                                          }}
                                        />
                                      </>
                                    ) : null}
                                    {v.bf?.logo?.none ? (
                                      <>
                                        <span
                                          aria-hidden="true"
                                          style={{
                                            flex: 'none',
                                            width: '48px',
                                            height: '48px',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'var(--background)',
                                            border: '1px solid var(--border)',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {$t(v.bf?.syIni)}
                                        </span>
                                      </>
                                    ) : null}
                                    <div
                                      style={{
                                        flex: '1',
                                        minWidth: '0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '2px',
                                      }}
                                    >
                                      <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                        {$t(v.bf?.f?.name)}
                                      </span>
                                      <span
                                        style={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '6px',
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="lock" />
                                        {'Synced from LoyalCore · view only'}
                                      </span>
                                    </div>
                                  </div>
                                  <dl
                                    style={{
                                      margin: '0',
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,150px),1fr))',
                                      gap: '12px 20px',
                                    }}
                                  >
                                    {$for(v, v.bf?.syRows, 'x', (v) => (
                                      <>
                                        <div
                                          style={{
                                            minWidth: '0',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                          }}
                                        >
                                          <dt
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {$t(v.x?.k)}
                                          </dt>
                                          <dd
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;font-family:${v.x?.ff ?? ''}`,
                                            )}
                                          >
                                            {$t(v.x?.v)}
                                          </dd>
                                        </div>
                                      </>
                                    ))}
                                  </dl>
                                </section>
                              </>
                            ) : null}{' '}
                            <div style={$css(v.bf?.frA)}>
                              {v.bf?.s3 ? (
                                <>
                                  <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                    {$t(v.bf?.contentH)}
                                  </span>
                                </>
                              ) : null}
                              {v.bf?.notS3 ? (
                                <>
                                  {' '}
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                                      gap: '16px',
                                    }}
                                  >
                                    {' '}
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Brand code'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="text"
                                        value={$val(v.bf?.f?.code)}
                                        onChange={v.bf?.set?.code}
                                        aria-invalid={v.bf?.e?.code?.inv}
                                        placeholder="e.g. SBUX"
                                        style={{
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 16px',
                                          boxSizing: 'border-box',
                                          background: 'var(--background)',
                                          color: 'var(--foreground)',
                                          border: '1px solid var(--input, var(--border))',
                                          fontSize: '14px',
                                          fontFamily: 'var(--font-mono)',
                                        }}
                                      />
                                      {v.bf?.e?.code?.has ? (
                                        <>
                                          <span
                                            role="alert"
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--destructive)',
                                            }}
                                          >
                                            {$t(v.bf?.e?.code?.text)}
                                          </span>
                                        </>
                                      ) : null}
                                    </label>{' '}
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Brand name'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="text"
                                        value={$val(v.bf?.f?.name)}
                                        onChange={v.bf?.set?.name}
                                        aria-invalid={v.bf?.e?.name?.inv}
                                        placeholder="e.g. Starbucks"
                                        style={{
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 16px',
                                          boxSizing: 'border-box',
                                          background: 'var(--background)',
                                          color: 'var(--foreground)',
                                          border: '1px solid var(--input, var(--border))',
                                          fontSize: '14px',
                                        }}
                                      />
                                      {v.bf?.e?.name?.has ? (
                                        <>
                                          <span
                                            role="alert"
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--destructive)',
                                            }}
                                          >
                                            {$t(v.bf?.e?.name?.text)}
                                          </span>
                                        </>
                                      ) : null}
                                    </label>{' '}
                                  </div>{' '}
                                  <div style={$css(v.bf?.chW)}>
                                    {' '}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                      <label htmlFor="bf-st" style={{ fontSize: '13px', fontWeight: '500' }}>
                                        {'Status'}
                                      </label>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <select
                                          id="bf-st"
                                          data-slot="native-select"
                                          value={$val(v.bf?.f?.status)}
                                          onChange={v.bf?.setStatus}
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
                                          {$for(v, v.bf?.statuses, 'o', (v) => (
                                            <>
                                              <option value={$val(v.o?.l)}>{$t(v.o?.l)}</option>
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
                                    </div>{' '}
                                    <div
                                      style={{
                                        position: 'relative',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                      }}
                                    >
                                      <span
                                        id="bf-ch"
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Sales channel'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>{' '}
                                      <button
                                        type="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={v.bf?.ch?.open}
                                        aria-labelledby="bf-ch"
                                        onClick={v.bf?.ch?.toggle}
                                        style={$css(
                                          `position:relative;display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-height:40px;width:100%;padding:4px 36px 4px 12px;box-sizing:border-box;border-radius:20px;border:1px solid ${v.bf?.ch?.bd ?? ''};background:var(--background);color:var(--foreground);font:inherit;font-size:14px;text-align:left;cursor:pointer`,
                                        )}
                                      >
                                        {$for(v, v.bf?.ch?.chips, 'c', (v) => (
                                          <>
                                            <span
                                              style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                height: '26px',
                                                padding: '0 10px',
                                                borderRadius: '999px',
                                                fontSize: '13px',
                                                fontWeight: '500',
                                                background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                                color: 'var(--primary)',
                                              }}
                                            >
                                              {$t(v.c?.l)}
                                            </span>
                                          </>
                                        ))}
                                        {v.bf?.ch?.empty ? (
                                          <>
                                            <span style={{ color: 'var(--muted-foreground)' }}>
                                              {'Select sales channel'}
                                            </span>
                                          </>
                                        ) : null}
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
                                      </button>{' '}
                                      {v.bf?.ch?.open ? (
                                        <>
                                          <div
                                            aria-hidden="true"
                                            onClick={v.bf?.ch?.close}
                                            style={{ position: 'fixed', inset: '0', zIndex: '5' }}
                                          />
                                          <div
                                            role="listbox"
                                            aria-multiselectable="true"
                                            aria-labelledby="bf-ch"
                                            style={{
                                              position: 'absolute',
                                              zIndex: '6',
                                              top: 'calc(100% + 4px)',
                                              left: '0',
                                              right: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                              padding: '6px',
                                              borderRadius: '16px',
                                              border: '1px solid var(--border)',
                                              background: 'var(--popover, var(--card))',
                                              boxShadow: '0 12px 32px -12px rgba(30,10,60,.3)',
                                            }}
                                          >
                                            {$for(v, v.bf?.ch?.opts, 'o', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  role="option"
                                                  aria-selected={v.o?.on}
                                                  onClick={v.o?.pick}
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    width: '100%',
                                                    padding: '10px 12px',
                                                    border: 'none',
                                                    borderRadius: '12px',
                                                    background: 'transparent',
                                                    font: 'inherit',
                                                    textAlign: 'left',
                                                    cursor: 'pointer',
                                                  }}
                                                  className={$cx(undefined, P1)}
                                                >
                                                  <span
                                                    aria-hidden="true"
                                                    style={$css(
                                                      `flex:none;display:flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:5px;border:1.5px solid ${v.o?.cb ?? ''};background:${v.o?.cbg ?? ''};color:#fff`,
                                                    )}
                                                  >
                                                    {v.o?.isOn ? (
                                                      <>
                                                        <Ext $c={DS.Icon} name="check" />
                                                      </>
                                                    ) : null}
                                                  </span>
                                                  <span
                                                    style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}
                                                  >
                                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>
                                                      {$t(v.o?.l)}
                                                    </span>
                                                    <span
                                                      style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                                    >
                                                      {$t(v.o?.tip)}
                                                    </span>
                                                  </span>
                                                </button>
                                              </>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}{' '}
                                      {v.bf?.ch?.err ? (
                                        <>
                                          <span
                                            role="alert"
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--destructive)',
                                            }}
                                          >
                                            {$t(v.bf?.ch?.errT)}
                                          </span>
                                        </>
                                      ) : null}
                                    </div>{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '12px',
                                  }}
                                >
                                  <label htmlFor="bf-det" style={{ fontSize: '13px', fontWeight: '500' }}>
                                    {'Brand details'}
                                  </label>
                                  <div
                                    data-variant="default"
                                    data-slot="tabs-list"
                                    role="tablist"
                                    aria-label="Details language"
                                    style={{
                                      display: 'flex',
                                      gap: '2px',
                                      padding: '3px',
                                      borderRadius: '999px',
                                      background: 'var(--muted)',
                                    }}
                                  >
                                    {$for(v, v.bf?.langs, 't', (v) => (
                                      <>
                                        <button
                                          data-state={v.t?.st}
                                          data-slot="tabs-trigger"
                                          type="button"
                                          role="tab"
                                          aria-selected={v.t?.sel}
                                          onClick={v.t?.go}
                                          style={$css(
                                            `height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                          )}
                                        >
                                          {$t(v.t?.l)}
                                        </button>
                                      </>
                                    ))}
                                  </div>
                                </div>
                                <textarea
                                  id="bf-det"
                                  value={$val(v.bf?.det)}
                                  onChange={v.bf?.setDet}
                                  rows="4"
                                  placeholder={v.bf?.detPh}
                                  style={{
                                    minHeight: '104px',
                                    borderRadius: '16px',
                                    padding: '12px 16px',
                                    boxSizing: 'border-box',
                                    background: 'var(--background)',
                                    color: 'var(--foreground)',
                                    border: '1px solid var(--input, var(--border))',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    resize: 'vertical',
                                  }}
                                />
                              </div>{' '}
                              {v.bf?.notS3 ? (
                                <>
                                  <div style={$css(v.bf?.frA)}>
                                    {v.bf?.s3 ? (
                                      <>
                                        <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                          {'Logo'}
                                        </span>
                                      </>
                                    ) : null}{' '}
                                    <div
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Logo'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>{' '}
                                      {v.bf?.logo?.has ? (
                                        <>
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '12px',
                                              padding: '12px',
                                              borderRadius: '16px',
                                              border: '1px solid var(--border)',
                                            }}
                                          >
                                            <img
                                              src={v.bf?.logo?.src}
                                              alt="Logo preview"
                                              style={{
                                                width: '56px',
                                                height: '56px',
                                                flex: 'none',
                                                borderRadius: '14px',
                                                objectFit: 'contain',
                                                background: '#fff',
                                                border: '1px solid var(--border)',
                                              }}
                                            />
                                            <span
                                              style={{
                                                flex: '1',
                                                minWidth: '0',
                                                fontSize: '13px',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {$t(v.bf?.logo?.name)}
                                            </span>
                                            <button
                                              type="button"
                                              data-slot="button"
                                              data-variant="ghost"
                                              aria-label="Remove logo"
                                              title="Remove logo"
                                              onClick={v.bf?.logo?.clear}
                                              style={{
                                                width: '32px',
                                                height: '32px',
                                                padding: '0',
                                                borderRadius: '999px',
                                                flex: 'none',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="trash-2" />
                                            </button>
                                          </div>
                                        </>
                                      ) : null}{' '}
                                      {v.bf?.logo?.none ? (
                                        <>
                                          <label
                                            className="mm-drop"
                                            style={$css(
                                              `position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:120px;padding:16px;box-sizing:border-box;border-radius:16px;border:1px dashed ${v.bf?.logo?.bd ?? ''};background:var(--background);text-align:center;cursor:pointer`,
                                            )}
                                          >
                                            <span
                                              aria-hidden="true"
                                              style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                            >
                                              <Ext $c={DS.Icon} name="upload" />
                                            </span>
                                            <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                              {'Click or drop an image'}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                lineHeight: '16px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {'Square PNG or JPG · up to 2 MB'}
                                            </span>
                                            <input
                                              type="file"
                                              accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                              aria-label="Upload logo"
                                              onChange={v.bf?.logo?.pick}
                                              style={{
                                                position: 'absolute',
                                                inset: '0',
                                                opacity: '0',
                                                cursor: 'pointer',
                                              }}
                                            />
                                          </label>
                                        </>
                                      ) : null}{' '}
                                      {v.bf?.logo?.err ? (
                                        <>
                                          <span
                                            role="alert"
                                            style={{
                                              fontSize: '12px',
                                              lineHeight: '16px',
                                              color: 'var(--destructive)',
                                            }}
                                          >
                                            {$t(v.bf?.logo?.errT)}
                                          </span>
                                        </>
                                      ) : null}
                                    </div>{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                              <div style={$css(v.bf?.frA)}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                  <span style={$css(v.bf?.cv?.tt)}>{'Cover'}</span>
                                  <span style={{ flex: '1' }} />
                                  <span style={{ flex: 'none', fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.bf?.cv?.count)}
                                  </span>
                                </div>{' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '0' }}>
                                  {' '}
                                  {v.bf?.cv?.canAdd ? (
                                    <>
                                      <label
                                        className="mm-drop"
                                        onDragOver={v.bf?.cv?.over}
                                        onDrop={v.bf?.cv?.drop}
                                        style={{
                                          position: 'relative',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          gap: '4px',
                                          minHeight: '112px',
                                          padding: '16px',
                                          boxSizing: 'border-box',
                                          borderRadius: '20px',
                                          border: '1px dashed var(--border)',
                                          background: 'var(--background)',
                                          textAlign: 'center',
                                          cursor: 'pointer',
                                        }}
                                      >
                                        <span
                                          aria-hidden="true"
                                          style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                        >
                                          <Ext $c={DS.Icon} name="upload" />
                                        </span>
                                        <span style={{ fontSize: '14px', lineHeight: '20px', fontWeight: '600' }}>
                                          {'Drop images or videos, or click to browse'}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '16px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {
                                            'JPG, PNG or MP4 · 2:1 · images at least 700 × 350 px · the first image is the cover'
                                          }
                                        </span>
                                        <input
                                          type="file"
                                          multiple={true}
                                          accept="image/png,image/jpeg,video/mp4"
                                          aria-label="Add images or videos"
                                          onChange={v.bf?.cv?.pick}
                                          style={{ position: 'absolute', width: '1px', height: '1px', opacity: '0' }}
                                        />
                                      </label>
                                    </>
                                  ) : null}{' '}
                                  {v.bf?.cv?.has ? (
                                    <>
                                      <div
                                        role="list"
                                        aria-label="Uploaded files"
                                        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                                      >
                                        {$for(v, v.bf?.cv?.items, 'm', (v) => (
                                          <>
                                            <div
                                              role="listitem"
                                              draggable={true}
                                              onDragStart={v.m?.dStart}
                                              onDragOver={v.m?.dOver}
                                              onDrop={v.m?.dDrop}
                                              onDragEnd={v.m?.dEnd}
                                              style={$css(
                                                `display:flex;align-items:center;gap:12px;min-width:0;padding:8px 8px 8px 4px;border-radius:16px;border:1px solid ${v.m?.bd ?? ''};background:var(--card);opacity:${v.m?.op ?? ''}`,
                                              )}
                                            >
                                              <button
                                                type="button"
                                                aria-label={v.m?.mvL}
                                                title="Drag to reorder · or use arrow keys"
                                                onKeyDown={v.m?.key}
                                                style={{
                                                  flex: 'none',
                                                  width: '28px',
                                                  height: '36px',
                                                  padding: '0',
                                                  border: 'none',
                                                  background: 'none',
                                                  borderRadius: '8px',
                                                  color: 'var(--muted-foreground)',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  cursor: 'grab',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="grip-vertical" />
                                              </button>
                                              <div
                                                style={$css(
                                                  `position:relative;flex:none;width:96px;aspect-ratio:2 / 1;border-radius:10px;overflow:hidden;background:${v.m?.bg ?? ''};border:1px solid var(--border);box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#fff`,
                                                )}
                                              >
                                                {v.m?.isImg ? (
                                                  <>
                                                    <img
                                                      src={v.m?.src}
                                                      alt=""
                                                      style={{
                                                        position: 'absolute',
                                                        inset: '0',
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                                {v.m?.isVid ? (
                                                  <>
                                                    <video
                                                      src={v.m?.src}
                                                      muted={true}
                                                      playsinline={true}
                                                      preload="metadata"
                                                      style={{
                                                        position: 'absolute',
                                                        inset: '0',
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                      }}
                                                    />
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        position: 'relative',
                                                        width: '24px',
                                                        height: '24px',
                                                        borderRadius: '999px',
                                                        background: 'rgba(0,0,0,.45)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                      }}
                                                    >
                                                      <svg
                                                        width="10"
                                                        height="10"
                                                        viewBox="0 0 24 24"
                                                        fill="currentColor"
                                                        aria-hidden="true"
                                                        style={{ marginLeft: '1px' }}
                                                      >
                                                        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                                                      </svg>
                                                    </span>
                                                  </>
                                                ) : null}
                                              </div>
                                              <div
                                                style={{
                                                  flex: '1',
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '2px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      minWidth: '0',
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      fontWeight: '500',
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                    }}
                                                    title={v.m?.name}
                                                  >
                                                    {$t(v.m?.name)}
                                                  </span>
                                                  <span
                                                    style={$css(
                                                      `flex:none;height:20px;padding:0 8px;display:inline-flex;align-items:center;border-radius:999px;font-size:11px;font-weight:600;background:${v.m?.tbg ?? ''};color:${v.m?.tfg ?? ''}`,
                                                    )}
                                                  >
                                                    {$t(v.m?.tag)}
                                                  </span>
                                                </span>
                                                <span
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '16px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {$t(v.m?.meta)}
                                                </span>
                                              </div>
                                              <button
                                                type="button"
                                                data-slot="button"
                                                data-variant="ghost"
                                                aria-label={v.m?.rmL}
                                                title="Delete"
                                                onClick={v.m?.rm}
                                                style={{
                                                  flex: 'none',
                                                  width: '36px',
                                                  height: '36px',
                                                  padding: '0',
                                                  borderRadius: '999px',
                                                  color: 'var(--destructive)',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="trash-2" />
                                              </button>
                                            </div>
                                          </>
                                        ))}
                                      </div>
                                    </>
                                  ) : null}{' '}
                                  <span
                                    style={{ fontSize: '12px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                  >
                                    {'Up to 5 files. Images play as a slide on the consumer app, in this order.'}
                                  </span>{' '}
                                  {v.bf?.cv?.err ? (
                                    <>
                                      <span
                                        role="alert"
                                        style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                      >
                                        {$t(v.bf?.cv?.errT)}
                                      </span>
                                    </>
                                  ) : null}
                                </div>{' '}
                              </div>{' '}
                            </div>{' '}
                            {v.bf?.showLocs ? (
                              <>
                                <div style={$css(v.bf?.locW)}>
                                  {' '}
                                  <div
                                    style={$css(
                                      `display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;padding-top:${v.bf?.locHdPad ?? ''}`,
                                    )}
                                  >
                                    {v.bf?.s3 ? (
                                      <>
                                        <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                          {'Branches'}
                                        </span>
                                      </>
                                    ) : null}
                                    {v.bf?.notS3 ? (
                                      <>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                          <span
                                            style={{ display: 'flex', gap: '2px', fontSize: '15px', fontWeight: '600' }}
                                          >
                                            {$t(v.bf?.brL)}
                                            <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                              {'*'}
                                            </span>
                                          </span>
                                          <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                            {'Where customers can use this brand’s offers and rewards in person.'}
                                          </span>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    <div
                                      style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}
                                    >
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="link"
                                        onClick={v.bf?.dlTemplate}
                                        style={{ height: '36px', padding: '0 6px' }}
                                      >
                                        {'Download template'}
                                      </button>
                                      <label
                                        data-slot="button"
                                        data-variant="outline"
                                        style={{
                                          position: 'relative',
                                          height: '36px',
                                          borderRadius: '999px',
                                          padding: '0 14px',
                                          gap: '6px',
                                          overflow: 'hidden',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="upload" />
                                        {'Upload list'}
                                        <input
                                          type="file"
                                          accept=".csv,text/csv"
                                          aria-label="Upload location list (CSV)"
                                          onChange={v.bf?.uploadLocs}
                                          style={{ position: 'absolute', inset: '0', opacity: '0', cursor: 'pointer' }}
                                        />
                                      </label>
                                      {v.bf?.notS3 ? (
                                        <>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="default"
                                            onClick={v.bf?.addLoc}
                                            style={{
                                              height: '36px',
                                              borderRadius: '999px',
                                              padding: '0 14px',
                                              gap: '6px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="plus" />
                                            {$t(v.bf?.brA)}
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                  </div>{' '}
                                  {v.bf?.hasLocs ? (
                                    <>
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
                                        <table data-slot="table" style={{ width: '100%', minWidth: '780px' }}>
                                          <thead data-slot="table-header">
                                            <tr data-slot="table-row">
                                              <th data-slot="table-head" style={{ width: '24%' }}>
                                                {$t(v.bf?.brN)}
                                              </th>
                                              <th data-slot="table-head" style={{ width: '36%' }}>
                                                {'Address'}
                                              </th>
                                              <th data-slot="table-head">{'City / province'}</th>
                                              <th data-slot="table-head">{'Country'}</th>
                                              <th data-slot="table-head" style={{ width: '1%' }}>
                                                <span
                                                  style={{
                                                    position: 'absolute',
                                                    width: '1px',
                                                    height: '1px',
                                                    overflow: 'hidden',
                                                    clip: 'rect(0 0 0 0)',
                                                  }}
                                                >
                                                  {'Remove'}
                                                </span>
                                              </th>
                                            </tr>
                                          </thead>
                                          <tbody data-slot="table-body">
                                            {' '}
                                            {$for(v, v.bf?.locs, 'l', (v) => (
                                              <>
                                                <tr data-slot="table-row">
                                                  {' '}
                                                  <td data-slot="table-cell">
                                                    <input
                                                      data-slot="input"
                                                      type="text"
                                                      value={$val(v.l?.name)}
                                                      onChange={v.l?.setName}
                                                      aria-label={v.l?.lbl?.name}
                                                      aria-invalid={v.l?.inv?.name}
                                                      placeholder={v.bf?.brN}
                                                      style={$css(
                                                        `width:100%;min-width:140px;height:36px;border-radius:999px;padding:0 12px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.l?.bd?.name ?? ''};font-size:13px`,
                                                      )}
                                                    />
                                                  </td>{' '}
                                                  <td data-slot="table-cell">
                                                    <input
                                                      data-slot="input"
                                                      type="text"
                                                      value={$val(v.l?.addr)}
                                                      onChange={v.l?.setAddr}
                                                      aria-label={v.l?.lbl?.addr}
                                                      aria-invalid={v.l?.inv?.addr}
                                                      placeholder="Street, ward, district"
                                                      style={$css(
                                                        `width:100%;min-width:200px;height:36px;border-radius:999px;padding:0 12px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.l?.bd?.addr ?? ''};font-size:13px`,
                                                      )}
                                                    />
                                                  </td>{' '}
                                                  <td data-slot="table-cell">
                                                    <span style={{ position: 'relative', display: 'flex' }}>
                                                      <select
                                                        data-slot="native-select"
                                                        aria-label={v.l?.lbl?.city}
                                                        aria-invalid={v.l?.inv?.city}
                                                        value={$val(v.l?.city)}
                                                        onChange={v.l?.setCity}
                                                        style={$css(
                                                          `width:100%;min-width:150px;height:36px;border-radius:999px;padding:0 32px 0 12px;box-sizing:border-box;appearance:none;-webkit-appearance:none;border:1px solid ${v.l?.bd?.city ?? ''};background-color:var(--background);color:var(--foreground);font-size:13px;cursor:pointer`,
                                                        )}
                                                      >
                                                        {$for(v, v.l?.cityOpts, 'o', (v) => (
                                                          <>
                                                            <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                                          </>
                                                        ))}
                                                      </select>
                                                      <span
                                                        aria-hidden="true"
                                                        style={{
                                                          position: 'absolute',
                                                          right: '12px',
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
                                                  </td>{' '}
                                                  <td data-slot="table-cell">
                                                    <span style={{ position: 'relative', display: 'flex' }}>
                                                      <select
                                                        data-slot="native-select"
                                                        aria-label={v.l?.lbl?.country}
                                                        value={$val(v.l?.country)}
                                                        onChange={v.l?.setCountry}
                                                        style={{
                                                          width: '100%',
                                                          minWidth: '120px',
                                                          height: '36px',
                                                          borderRadius: '999px',
                                                          padding: '0 32px 0 12px',
                                                          boxSizing: 'border-box',
                                                          appearance: 'none',
                                                          WebkitAppearance: 'none',
                                                          border: '1px solid var(--input, var(--border))',
                                                          backgroundColor: 'var(--background)',
                                                          color: 'var(--foreground)',
                                                          fontSize: '13px',
                                                          cursor: 'pointer',
                                                        }}
                                                      >
                                                        {$for(v, v.l?.countryOpts, 'o', (v) => (
                                                          <>
                                                            <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                                          </>
                                                        ))}
                                                      </select>
                                                      <span
                                                        aria-hidden="true"
                                                        style={{
                                                          position: 'absolute',
                                                          right: '12px',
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
                                                  </td>{' '}
                                                  <td data-slot="table-cell">
                                                    <button
                                                      type="button"
                                                      data-slot="button"
                                                      data-variant="ghost"
                                                      aria-label={v.l?.lbl?.del}
                                                      title="Remove location"
                                                      onClick={v.l?.del}
                                                      style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        padding: '0',
                                                        borderRadius: '999px',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      <Ext $c={DS.Icon} name="trash-2" />
                                                    </button>
                                                  </td>{' '}
                                                </tr>
                                              </>
                                            ))}{' '}
                                          </tbody>
                                        </table>
                                      </div>
                                      {v.bf?.s3 ? (
                                        <>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="secondary"
                                            onClick={v.bf?.addLoc}
                                            style={{
                                              alignSelf: 'flex-start',
                                              height: '36px',
                                              borderRadius: '999px',
                                              padding: '0 14px',
                                              gap: '6px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="plus" />
                                            {$t(v.bf?.brA)}
                                          </button>
                                        </>
                                      ) : null}
                                      {v.bf?.notS3 ? (
                                        <>
                                          <span
                                            style={{
                                              fontSize: '13px',
                                              color: 'var(--muted-foreground)',
                                              fontVariantNumeric: 'tabular-nums',
                                            }}
                                          >
                                            {$t(v.bf?.locCount)}
                                          </span>
                                        </>
                                      ) : null}
                                    </>
                                  ) : null}{' '}
                                  {v.bf?.noLocs ? (
                                    <>
                                      <div
                                        style={$css(
                                          `padding:24px 16px;border:1px dashed ${v.bf?.locBd ?? ''};border-radius:16px;text-align:center;font-size:14px;line-height:20px;color:var(--muted-foreground)`,
                                        )}
                                      >
                                        {
                                          'No location yet. Add stores one by one, or upload the CSV template with all stores at once.'
                                        }
                                      </div>
                                      {v.bf?.s3 ? (
                                        <>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="secondary"
                                            onClick={v.bf?.addLoc}
                                            style={{
                                              alignSelf: 'flex-start',
                                              height: '36px',
                                              borderRadius: '999px',
                                              padding: '0 14px',
                                              gap: '6px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="plus" />
                                            {$t(v.bf?.brA)}
                                          </button>
                                        </>
                                      ) : null}
                                    </>
                                  ) : null}{' '}
                                  {v.bf?.locErr ? (
                                    <>
                                      <span
                                        role="alert"
                                        style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--destructive)' }}
                                      >
                                        {$t(v.bf?.locErrT)}
                                      </span>
                                    </>
                                  ) : null}{' '}
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.bf?.isBr ? (
                          <>
                            <div
                              data-ds-new="Bước Chi nhánh trong Chỉnh sửa thương hiệu (16/12/2026)"
                              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
                            >
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Branches'}</span>
                              <span style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}>
                                {
                                  'Add a description, a note and banners for each branch. Location details are synced from LoyalCore and can’t be edited here.'
                                }
                              </span>
                            </div>
                            {v.bf?.br?.has ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                  {$for(v, v.bf?.br?.items, 'm', (v) => (
                                    <>
                                      <div
                                        data-br-idx={v.m?.idx}
                                        style={$css(
                                          `display:flex;flex-direction:column;border:1px solid ${v.m?.bd ?? ''};border-radius:16px;background:var(--card);overflow:hidden`,
                                        )}
                                      >
                                        <button
                                          type="button"
                                          aria-expanded={v.m?.exp}
                                          onClick={v.m?.toggle}
                                          style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            width: '100%',
                                            padding: '14px 16px',
                                            border: 'none',
                                            background: 'transparent',
                                            font: 'inherit',
                                            textAlign: 'left',
                                            cursor: 'pointer',
                                            color: 'var(--foreground)',
                                          }}
                                        >
                                          <span
                                            aria-hidden="true"
                                            style={{
                                              flex: 'none',
                                              display: 'flex',
                                              width: '36px',
                                              height: '36px',
                                              borderRadius: '10px',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              background: 'var(--muted)',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="map" />
                                          </span>
                                          <span
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontSize: '14px',
                                                lineHeight: '20px',
                                                fontWeight: '600',
                                                overflowWrap: 'anywhere',
                                              }}
                                            >
                                              {$t(v.m?.name)}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                lineHeight: '16px',
                                                color: 'var(--muted-foreground)',
                                                overflowWrap: 'anywhere',
                                              }}
                                            >
                                              {$t(v.m?.sub)}
                                            </span>
                                            {v.m?.ctHas ? (
                                              <>
                                                <span style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                                  {$for(v, v.m?.cts, 'c', (v) => (
                                                    <>
                                                      <span
                                                        style={{
                                                          display: 'inline-flex',
                                                          alignItems: 'center',
                                                          height: '20px',
                                                          padding: '0 8px',
                                                          borderRadius: '999px',
                                                          fontSize: '11px',
                                                          fontWeight: '500',
                                                          whiteSpace: 'nowrap',
                                                          background: 'var(--muted)',
                                                          color: 'var(--foreground)',
                                                        }}
                                                      >
                                                        {$t(v.c?.t)}
                                                      </span>
                                                    </>
                                                  ))}
                                                </span>
                                              </>
                                            ) : null}
                                            {v.m?.ctNone ? (
                                              <>
                                                <span
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '16px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {'No content yet'}
                                                </span>
                                              </>
                                            ) : null}
                                          </span>
                                          <span
                                            aria-hidden="true"
                                            style={$css(
                                              `flex:none;display:flex;color:var(--muted-foreground);transform:rotate(${v.m?.rot ?? ''});transition:transform .15s`,
                                            )}
                                          >
                                            <Ext $c={DS.Icon} name="chevron-down" />
                                          </span>
                                        </button>
                                        {v.m?.isOpen ? (
                                          <>
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '16px',
                                                padding: '0 16px 16px',
                                              }}
                                            >
                                              <section
                                                aria-label="Location"
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '14px',
                                                  padding: '16px',
                                                  border: '1px solid var(--border)',
                                                  borderRadius: '16px',
                                                  background: 'var(--muted)',
                                                }}
                                              >
                                                <div
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    gap: '12px',
                                                    flexWrap: 'wrap',
                                                  }}
                                                >
                                                  <span
                                                    style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}
                                                  >
                                                    {'Location'}
                                                  </span>
                                                  <span
                                                    style={{
                                                      display: 'inline-flex',
                                                      alignItems: 'center',
                                                      gap: '6px',
                                                      fontSize: '12px',
                                                      lineHeight: '16px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="lock" />
                                                    {'Synced from LoyalCore · view only'}
                                                  </span>
                                                </div>
                                                <dl
                                                  style={{
                                                    margin: '0',
                                                    display: 'grid',
                                                    gridTemplateColumns:
                                                      'repeat(auto-fill,minmax(min(100%,180px),1fr))',
                                                    gap: '12px 20px',
                                                  }}
                                                >
                                                  {$for(v, v.m?.rows, 'x', (v) => (
                                                    <>
                                                      <div
                                                        style={{
                                                          minWidth: '0',
                                                          display: 'flex',
                                                          flexDirection: 'column',
                                                          gap: '2px',
                                                        }}
                                                      >
                                                        <dt
                                                          style={{
                                                            fontSize: '12px',
                                                            lineHeight: '16px',
                                                            color: 'var(--muted-foreground)',
                                                          }}
                                                        >
                                                          {$t(v.x?.k)}
                                                        </dt>
                                                        <dd
                                                          style={$css(
                                                            `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;font-family:${v.x?.ff ?? ''}`,
                                                          )}
                                                        >
                                                          {$t(v.x?.v)}
                                                        </dd>
                                                      </div>
                                                    </>
                                                  ))}
                                                </dl>
                                              </section>
                                              <div style={$css(v.m?.card)}>
                                                <div
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    gap: '12px',
                                                    flexWrap: 'wrap',
                                                  }}
                                                >
                                                  <span
                                                    style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}
                                                  >
                                                    {'Branch content'}
                                                  </span>
                                                  <div
                                                    data-variant="default"
                                                    data-slot="tabs-list"
                                                    role="tablist"
                                                    aria-label="Content language"
                                                    style={{
                                                      display: 'flex',
                                                      gap: '2px',
                                                      padding: '3px',
                                                      borderRadius: '999px',
                                                      background: 'var(--muted)',
                                                    }}
                                                  >
                                                    {$for(v, v.m?.langs, 'g', (v) => (
                                                      <>
                                                        <button
                                                          data-state={v.g?.st}
                                                          data-slot="tabs-trigger"
                                                          type="button"
                                                          role="tab"
                                                          aria-selected={v.g?.sel}
                                                          onClick={v.g?.go}
                                                          style={$css(
                                                            `display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border:none;border-radius:999px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;background:${v.g?.bg ?? ''};color:${v.g?.fg ?? ''};box-shadow:${v.g?.sh ?? ''}`,
                                                          )}
                                                        >
                                                          {$t(v.g?.l)}
                                                          {v.g?.dot ? (
                                                            <>
                                                              <span
                                                                role="img"
                                                                aria-label={v.g?.dotL}
                                                                style={{
                                                                  width: '6px',
                                                                  height: '6px',
                                                                  borderRadius: '999px',
                                                                  background: 'var(--status-success-dot, #22c55e)',
                                                                }}
                                                              />
                                                            </>
                                                          ) : null}
                                                        </button>
                                                      </>
                                                    ))}
                                                  </div>
                                                </div>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'space-between',
                                                      gap: '12px',
                                                    }}
                                                  >
                                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                                      {'Description'}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontSize: '12px',
                                                        color: 'var(--muted-foreground)',
                                                        fontVariantNumeric: 'tabular-nums',
                                                      }}
                                                    >
                                                      {$t(v.m?.descN)}
                                                    </span>
                                                  </div>
                                                  <textarea
                                                    aria-label={v.m?.descA}
                                                    data-i18n="off"
                                                    value={$val(v.m?.desc)}
                                                    onChange={v.m?.setDesc}
                                                    rows="4"
                                                    placeholder={v.m?.descPh}
                                                    style={{
                                                      minHeight: '104px',
                                                      borderRadius: '16px',
                                                      padding: '12px 16px',
                                                      boxSizing: 'border-box',
                                                      background: 'var(--background)',
                                                      color: 'var(--foreground)',
                                                      border: '1px solid var(--input, var(--border))',
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      resize: 'vertical',
                                                      fontFamily: 'inherit',
                                                    }}
                                                  />
                                                </div>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'space-between',
                                                      gap: '12px',
                                                    }}
                                                  >
                                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                                      {'Note '}
                                                      <span
                                                        style={{ fontWeight: '400', color: 'var(--muted-foreground)' }}
                                                      >
                                                        {'(optional)'}
                                                      </span>
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontSize: '12px',
                                                        color: 'var(--muted-foreground)',
                                                        fontVariantNumeric: 'tabular-nums',
                                                      }}
                                                    >
                                                      {$t(v.m?.noteN)}
                                                    </span>
                                                  </div>
                                                  <textarea
                                                    aria-label={v.m?.noteA}
                                                    data-i18n="off"
                                                    value={$val(v.m?.note)}
                                                    onChange={v.m?.setNote}
                                                    rows="3"
                                                    placeholder={v.m?.notePh}
                                                    style={{
                                                      minHeight: '80px',
                                                      borderRadius: '16px',
                                                      padding: '12px 16px',
                                                      boxSizing: 'border-box',
                                                      background: 'var(--background)',
                                                      color: 'var(--foreground)',
                                                      border: '1px solid var(--input, var(--border))',
                                                      fontSize: '14px',
                                                      lineHeight: '20px',
                                                      resize: 'vertical',
                                                      fontFamily: 'inherit',
                                                    }}
                                                  />
                                                </div>
                                              </div>
                                              <div style={$css(v.m?.card)}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                  <span style={$css(v.m?.cv?.tt)}>{'Branch banner'}</span>
                                                  <span style={{ flex: '1' }} />
                                                  <span
                                                    style={{
                                                      flex: 'none',
                                                      fontSize: '13px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.m?.cv?.count)}
                                                  </span>
                                                </div>{' '}
                                                <div
                                                  style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '12px',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  {' '}
                                                  {v.m?.cv?.canAdd ? (
                                                    <>
                                                      <label
                                                        className="mm-drop"
                                                        onDragOver={v.m?.cv?.over}
                                                        onDrop={v.m?.cv?.drop}
                                                        style={{
                                                          position: 'relative',
                                                          display: 'flex',
                                                          flexDirection: 'column',
                                                          alignItems: 'center',
                                                          justifyContent: 'center',
                                                          gap: '4px',
                                                          minHeight: '112px',
                                                          padding: '16px',
                                                          boxSizing: 'border-box',
                                                          borderRadius: '20px',
                                                          border: '1px dashed var(--border)',
                                                          background: 'var(--background)',
                                                          textAlign: 'center',
                                                          cursor: 'pointer',
                                                        }}
                                                      >
                                                        <span
                                                          aria-hidden="true"
                                                          style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                                        >
                                                          <Ext $c={DS.Icon} name="upload" />
                                                        </span>
                                                        <span
                                                          style={{
                                                            fontSize: '14px',
                                                            lineHeight: '20px',
                                                            fontWeight: '600',
                                                          }}
                                                        >
                                                          {'Drop images or videos, or click to browse'}
                                                        </span>
                                                        <span
                                                          style={{
                                                            fontSize: '12px',
                                                            lineHeight: '16px',
                                                            color: 'var(--muted-foreground)',
                                                          }}
                                                        >
                                                          {
                                                            'JPG, PNG or MP4 · 2:1 · images at least 700 × 350 px · the first image is the cover'
                                                          }
                                                        </span>
                                                        <input
                                                          type="file"
                                                          multiple={true}
                                                          accept="image/png,image/jpeg,video/mp4"
                                                          aria-label="Add branch banner"
                                                          onChange={v.m?.cv?.pick}
                                                          style={{
                                                            position: 'absolute',
                                                            width: '1px',
                                                            height: '1px',
                                                            opacity: '0',
                                                          }}
                                                        />
                                                      </label>
                                                    </>
                                                  ) : null}{' '}
                                                  {v.m?.cv?.has ? (
                                                    <>
                                                      <div
                                                        role="list"
                                                        aria-label="Uploaded files"
                                                        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                                                      >
                                                        {$for(v, v.m?.cv?.items, 'm', (v) => (
                                                          <>
                                                            <div
                                                              role="listitem"
                                                              draggable={true}
                                                              onDragStart={v.m?.dStart}
                                                              onDragOver={v.m?.dOver}
                                                              onDrop={v.m?.dDrop}
                                                              onDragEnd={v.m?.dEnd}
                                                              style={$css(
                                                                `display:flex;align-items:center;gap:12px;min-width:0;padding:8px 8px 8px 4px;border-radius:16px;border:1px solid ${v.m?.bd ?? ''};background:var(--card);opacity:${v.m?.op ?? ''}`,
                                                              )}
                                                            >
                                                              <button
                                                                type="button"
                                                                aria-label={v.m?.mvL}
                                                                title="Drag to reorder · or use arrow keys"
                                                                onKeyDown={v.m?.key}
                                                                style={{
                                                                  flex: 'none',
                                                                  width: '28px',
                                                                  height: '36px',
                                                                  padding: '0',
                                                                  border: 'none',
                                                                  background: 'none',
                                                                  borderRadius: '8px',
                                                                  color: 'var(--muted-foreground)',
                                                                  display: 'flex',
                                                                  alignItems: 'center',
                                                                  justifyContent: 'center',
                                                                  cursor: 'grab',
                                                                }}
                                                              >
                                                                <Ext $c={DS.Icon} name="grip-vertical" />
                                                              </button>
                                                              <div
                                                                style={$css(
                                                                  `position:relative;flex:none;width:96px;aspect-ratio:2 / 1;border-radius:10px;overflow:hidden;background:${v.m?.bg ?? ''};border:1px solid var(--border);box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#fff`,
                                                                )}
                                                              >
                                                                {v.m?.isImg ? (
                                                                  <>
                                                                    <img
                                                                      src={v.m?.src}
                                                                      alt=""
                                                                      style={{
                                                                        position: 'absolute',
                                                                        inset: '0',
                                                                        width: '100%',
                                                                        height: '100%',
                                                                        objectFit: 'cover',
                                                                      }}
                                                                    />
                                                                  </>
                                                                ) : null}
                                                                {v.m?.isVid ? (
                                                                  <>
                                                                    <video
                                                                      src={v.m?.src}
                                                                      muted={true}
                                                                      playsinline={true}
                                                                      preload="metadata"
                                                                      style={{
                                                                        position: 'absolute',
                                                                        inset: '0',
                                                                        width: '100%',
                                                                        height: '100%',
                                                                        objectFit: 'cover',
                                                                      }}
                                                                    />
                                                                    <span
                                                                      aria-hidden="true"
                                                                      style={{
                                                                        position: 'relative',
                                                                        width: '24px',
                                                                        height: '24px',
                                                                        borderRadius: '999px',
                                                                        background: 'rgba(0,0,0,.45)',
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                      }}
                                                                    >
                                                                      <svg
                                                                        width="10"
                                                                        height="10"
                                                                        viewBox="0 0 24 24"
                                                                        fill="currentColor"
                                                                        aria-hidden="true"
                                                                        style={{ marginLeft: '1px' }}
                                                                      >
                                                                        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                                                                      </svg>
                                                                    </span>
                                                                  </>
                                                                ) : null}
                                                              </div>
                                                              <div
                                                                style={{
                                                                  flex: '1',
                                                                  minWidth: '0',
                                                                  display: 'flex',
                                                                  flexDirection: 'column',
                                                                  gap: '2px',
                                                                }}
                                                              >
                                                                <span
                                                                  style={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: '8px',
                                                                    minWidth: '0',
                                                                  }}
                                                                >
                                                                  <span
                                                                    style={{
                                                                      minWidth: '0',
                                                                      fontSize: '14px',
                                                                      lineHeight: '20px',
                                                                      fontWeight: '500',
                                                                      overflow: 'hidden',
                                                                      textOverflow: 'ellipsis',
                                                                      whiteSpace: 'nowrap',
                                                                    }}
                                                                    title={v.m?.name}
                                                                  >
                                                                    {$t(v.m?.name)}
                                                                  </span>
                                                                  <span
                                                                    style={$css(
                                                                      `flex:none;height:20px;padding:0 8px;display:inline-flex;align-items:center;border-radius:999px;font-size:11px;font-weight:600;background:${v.m?.tbg ?? ''};color:${v.m?.tfg ?? ''}`,
                                                                    )}
                                                                  >
                                                                    {$t(v.m?.tag)}
                                                                  </span>
                                                                </span>
                                                                <span
                                                                  style={{
                                                                    fontSize: '12px',
                                                                    lineHeight: '16px',
                                                                    color: 'var(--muted-foreground)',
                                                                  }}
                                                                >
                                                                  {$t(v.m?.meta)}
                                                                </span>
                                                              </div>
                                                              <button
                                                                type="button"
                                                                data-slot="button"
                                                                data-variant="ghost"
                                                                aria-label={v.m?.rmL}
                                                                title="Delete"
                                                                onClick={v.m?.rm}
                                                                style={{
                                                                  flex: 'none',
                                                                  width: '36px',
                                                                  height: '36px',
                                                                  padding: '0',
                                                                  borderRadius: '999px',
                                                                  color: 'var(--destructive)',
                                                                }}
                                                              >
                                                                <Ext $c={DS.Icon} name="trash-2" />
                                                              </button>
                                                            </div>
                                                          </>
                                                        ))}
                                                      </div>
                                                    </>
                                                  ) : null}{' '}
                                                  {v.m?.cv?.err ? (
                                                    <>
                                                      <span
                                                        role="alert"
                                                        style={{
                                                          fontSize: '12px',
                                                          lineHeight: '16px',
                                                          color: 'var(--destructive)',
                                                        }}
                                                      >
                                                        {$t(v.m?.cv?.errT)}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </div>{' '}
                                              </div>
                                            </div>
                                          </>
                                        ) : null}
                                      </div>
                                    </>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {v.bf?.br?.none ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '28px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                  }}
                                >
                                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{'No branch yet'}</span>
                                  <span
                                    style={{
                                      fontSize: '14px',
                                      lineHeight: '20px',
                                      color: 'var(--muted-foreground)',
                                      maxWidth: '460px',
                                    }}
                                  >
                                    {
                                      'Branches are synced from LoyalCore. They appear here once LoyalCore adds an address for this brand.'
                                    }
                                  </span>
                                </div>
                              </>
                            ) : null}
                          </>
                        ) : null}{' '}
                        {v.bf?.isLay ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Brand page layout'}</span>
                              <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                                {
                                  'Choose how the brand page looks to customers in the consumer app. The preview on the brand detail page follows this choice.'
                                }
                              </span>
                            </div>{' '}
                            <div
                              role="radiogroup"
                              aria-label="Brand page layout"
                              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
                            >
                              {$for(v, v.bf?.lays, 'o', (v) => (
                                <>
                                  <button
                                    type="button"
                                    role="radio"
                                    aria-checked={v.o?.on}
                                    onClick={v.o?.pick}
                                    style={$css(
                                      `display:flex;align-items:center;gap:16px;text-align:left;width:100%;padding:16px;border-radius:20px;border:2px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};font:inherit;color:inherit;cursor:pointer`,
                                    )}
                                  >
                                    {v.o?.isC ? (
                                      <>
                                        <div
                                          style={{
                                            width: '84px',
                                            height: '120px',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#fff',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                          }}
                                        >
                                          <div
                                            style={{
                                              height: '52px',
                                              background: 'linear-gradient(135deg,#3b1a6b,#7b3fe4)',
                                            }}
                                          />
                                          <div
                                            style={{
                                              marginTop: '-10px',
                                              borderRadius: '10px 10px 0 0',
                                              background: '#fff',
                                              padding: '6px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                width: '55%',
                                                height: '6px',
                                                borderRadius: '3px',
                                                background: '#444',
                                              }}
                                            />
                                            <span style={{ height: '3px', borderRadius: '2px', background: '#ccc' }} />
                                            <span
                                              style={{
                                                width: '70%',
                                                height: '3px',
                                                borderRadius: '2px',
                                                background: '#ccc',
                                              }}
                                            />
                                            <span style={{ display: 'flex', gap: '4px', marginTop: '2px' }}>
                                              <span
                                                style={{
                                                  flex: '1',
                                                  height: '4px',
                                                  borderRadius: '2px',
                                                  background: 'var(--primary)',
                                                }}
                                              />
                                              <span
                                                style={{
                                                  flex: '1',
                                                  height: '4px',
                                                  borderRadius: '2px',
                                                  background: '#ddd',
                                                }}
                                              />
                                              <span
                                                style={{
                                                  flex: '1',
                                                  height: '4px',
                                                  borderRadius: '2px',
                                                  background: '#ddd',
                                                }}
                                              />
                                            </span>
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                              padding: '0 6px',
                                            }}
                                          >
                                            <span style={{ height: '10px', borderRadius: '4px', background: '#eee' }} />
                                          </div>
                                        </div>
                                      </>
                                    ) : null}
                                    {v.o?.isA ? (
                                      <>
                                        <div
                                          style={{
                                            width: '84px',
                                            height: '120px',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#fff',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                          }}
                                        >
                                          <div
                                            style={{
                                              height: '42px',
                                              background: 'linear-gradient(135deg,#3b1a6b,#7b3fe4)',
                                            }}
                                          />
                                          <div
                                            style={{
                                              margin: '-14px 6px 0',
                                              height: '30px',
                                              borderRadius: '8px',
                                              background: '#fff',
                                              boxShadow: '0 2px 6px rgba(0,0,0,.15)',
                                            }}
                                          />
                                          <div style={{ display: 'flex', gap: '4px', padding: '6px' }}>
                                            <span
                                              style={{
                                                flex: '1',
                                                height: '4px',
                                                borderRadius: '2px',
                                                background: 'var(--primary)',
                                              }}
                                            />
                                            <span
                                              style={{
                                                flex: '1',
                                                height: '4px',
                                                borderRadius: '2px',
                                                background: '#ddd',
                                              }}
                                            />
                                            <span
                                              style={{
                                                flex: '1',
                                                height: '4px',
                                                borderRadius: '2px',
                                                background: '#ddd',
                                              }}
                                            />
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                              padding: '0 6px',
                                            }}
                                          >
                                            <span style={{ height: '12px', borderRadius: '4px', background: '#eee' }} />
                                            <span style={{ height: '12px', borderRadius: '4px', background: '#eee' }} />
                                          </div>
                                        </div>
                                      </>
                                    ) : null}
                                    {v.o?.isB ? (
                                      <>
                                        <div
                                          style={{
                                            width: '84px',
                                            height: '120px',
                                            borderRadius: '12px',
                                            border: '1px solid var(--border)',
                                            background: '#fff',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                          }}
                                        >
                                          <div
                                            style={{
                                              position: 'relative',
                                              height: '46px',
                                              background: 'linear-gradient(135deg,#3b1a6b,#7b3fe4)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                position: 'absolute',
                                                left: '6px',
                                                bottom: '6px',
                                                width: '20px',
                                                height: '20px',
                                                borderRadius: '5px',
                                                background: '#fff',
                                              }}
                                            />
                                          </div>
                                          <div
                                            style={{
                                              padding: '6px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                width: '50%',
                                                height: '6px',
                                                borderRadius: '3px',
                                                background: '#444',
                                              }}
                                            />
                                            <span
                                              style={{
                                                width: '70%',
                                                height: '4px',
                                                borderRadius: '2px',
                                                background: '#ccc',
                                              }}
                                            />
                                            <span style={{ display: 'flex', gap: '3px' }}>
                                              <span
                                                style={{
                                                  width: '20px',
                                                  height: '8px',
                                                  borderRadius: '6px',
                                                  border: '1px solid #ccc',
                                                }}
                                              />
                                              <span
                                                style={{
                                                  width: '20px',
                                                  height: '8px',
                                                  borderRadius: '6px',
                                                  border: '1px solid #ccc',
                                                }}
                                              />
                                            </span>
                                          </div>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '4px',
                                              padding: '0 6px',
                                            }}
                                          >
                                            <span style={{ height: '12px', borderRadius: '4px', background: '#eee' }} />
                                            <span style={{ height: '12px', borderRadius: '4px', background: '#eee' }} />
                                          </div>
                                        </div>
                                      </>
                                    ) : null}
                                    <span
                                      style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                        {$t(v.o?.l)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '13px',
                                          lineHeight: '19px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.o?.d)}
                                      </span>
                                    </span>
                                  </button>
                                </>
                              ))}
                            </div>{' '}
                          </>
                        ) : null}{' '}
                        {v.bf?.isReview ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Review and confirm'}</span>
                              <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                                {$t(v.bf?.reviewSub)}
                              </span>
                            </div>{' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2px',
                                padding: '12px 16px',
                                borderRadius: '14px',
                                background: 'var(--muted)',
                              }}
                            >
                              {$for(v, v.bf?.review, 'r', (v) => (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'baseline',
                                      gap: '16px',
                                      padding: '6px 0',
                                      fontSize: '14px',
                                      lineHeight: '20px',
                                    }}
                                  >
                                    <span style={{ flex: 'none', color: 'var(--muted-foreground)' }}>{$t(v.r?.k)}</span>
                                    <span
                                      style={$css(
                                        `min-width:0;text-align:right;font-weight:${v.r?.fw ?? ''};color:${v.r?.c ?? ''};overflow-wrap:anywhere`,
                                      )}
                                    >
                                      {$t(v.r?.v)}
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>{' '}
                          </>
                        ) : null}{' '}
                      </div>
                      {v.bf?.s3 ? (
                        <>
                          <aside
                            aria-label="Brand preview"
                            data-i18n="off"
                            data-ds-new="Preview trong drawer Sửa trang thương hiệu: cùng khung với Preview của Sửa quà (máy 300×600, chọn ZMA / Mobile), cập nhật theo dữ liệu đang nhập."
                            style={{
                              flex: '0 0 340px',
                              maxWidth: '100%',
                              minWidth: '0',
                              boxSizing: 'border-box',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              padding: '16px',
                              borderRadius: '16px',
                              border: '1px solid var(--border)',
                              background: 'var(--muted)',
                              position: 'sticky',
                              top: '0',
                              alignSelf: 'flex-start',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ flex: '1', fontSize: '15px', fontWeight: '600' }}>{'Preview'}</span>
                              <div
                                role="radiogroup"
                                aria-label="Brand preview device"
                                style={{
                                  display: 'inline-flex',
                                  gap: '2px',
                                  padding: '3px',
                                  borderRadius: '999px',
                                  background: 'var(--background)',
                                }}
                              >
                                {$for(v, v.bf?.pv?.devs, 'o', (v) => (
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
                            </div>
                            <div
                              style={{
                                alignSelf: 'center',
                                flex: 'none',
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
                                  background: '#fff',
                                  color: '#1a1a2e',
                                  fontFamily: "var(--font-sans, 'Be Vietnam Pro', sans-serif)",
                                }}
                              >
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
                                </div>
                                {v.bf?.pv?.isZma ? (
                                  <>
                                    <div
                                      style={{
                                        flex: 'none',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '0 10px',
                                        borderBottom: '1px solid #ececf0',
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
                                        {$t(v.bf?.pv?.name)}
                                      </span>
                                      <span
                                        style={{
                                          height: '24px',
                                          padding: '0 8px',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '8px',
                                          borderRadius: '999px',
                                          border: '1px solid #ececf0',
                                          fontSize: '11px',
                                        }}
                                      >
                                        {'··· '}
                                        <span style={{ width: '1px', height: '12px', background: '#ececf0' }} />
                                        {' ✕'}
                                      </span>
                                    </div>
                                  </>
                                ) : null}
                                <div style={{ position: 'relative', flex: '1', minHeight: '0' }}>
                                  {' '}
                                  <div
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      overflowY: 'auto',
                                      overflowX: 'hidden',
                                      scrollbarWidth: 'none',
                                    }}
                                  >
                                    {' '}
                                    {v.bf?.pv?.layC ? (
                                      <>
                                        <div data-ds-new="Layout 1: banner full chiều rộng + sheet thông tin (16/12/2026)">
                                          <div
                                            style={$css(
                                              `position:relative;height:232px;background-color:#3b1a6b;background-image:${v.bf?.pv?.bannerBg ?? ''};background-size:cover;background-position:center`,
                                            )}
                                          >
                                            {v.bf?.pv?.hasBn ? (
                                              <>
                                                <img
                                                  src={v.bf?.pv?.bannerSrc}
                                                  alt=""
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block',
                                                  }}
                                                />
                                              </>
                                            ) : null}
                                            {v.bf?.pv?.hasDots ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    left: '0',
                                                    right: '0',
                                                    bottom: '34px',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    gap: '4px',
                                                  }}
                                                >
                                                  {$for(v, v.bf?.pv?.dots, 'd', (v) => (
                                                    <>
                                                      <button
                                                        type="button"
                                                        aria-label={v.d?.al}
                                                        onClick={v.d?.go}
                                                        style={$css(
                                                          `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                        )}
                                                      />
                                                    </>
                                                  ))}
                                                </div>
                                              </>
                                            ) : null}
                                            {v.bf?.pv?.notZma ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    top: '34px',
                                                    left: '12px',
                                                    right: '12px',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '999px',
                                                      background: 'rgba(20,20,30,.5)',
                                                      color: '#fff',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="arrow-left" />
                                                  </span>
                                                  <span
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '999px',
                                                      background: 'rgba(20,20,30,.5)',
                                                      color: '#fff',
                                                    }}
                                                  >
                                                    <svg
                                                      width="16"
                                                      height="16"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="#fff"
                                                      stroke-width="2"
                                                      stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                    >
                                                      <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                      <path d="M16 6l-4-4-4 4" />
                                                      <path d="M12 2v13" />
                                                    </svg>
                                                  </span>
                                                </div>
                                              </>
                                            ) : null}
                                          </div>
                                          <div
                                            style={{
                                              position: 'relative',
                                              marginTop: '-26px',
                                              borderRadius: '24px 24px 0 0',
                                              background: '#fff',
                                              padding: '16px 14px 0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '10px',
                                            }}
                                          >
                                            <div
                                              style={{
                                                display: 'flex',
                                                gap: '10px',
                                                alignItems: 'center',
                                                minWidth: '0',
                                              }}
                                            >
                                              <span
                                                style={{
                                                  flex: 'none',
                                                  width: '44px',
                                                  height: '44px',
                                                  borderRadius: '12px',
                                                  border: '1px solid #ececf2',
                                                  background: '#fff',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  overflow: 'hidden',
                                                }}
                                              >
                                                {v.bf?.pv?.hasLogo ? (
                                                  <>
                                                    <img
                                                      src={v.bf?.pv?.logo}
                                                      alt=""
                                                      style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'contain',
                                                        padding: '4px',
                                                        boxSizing: 'border-box',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                                {v.bf?.pv?.noLogo ? (
                                                  <>
                                                    <span
                                                      style={{ fontSize: '15px', fontWeight: '700', color: '#6b2bd9' }}
                                                    >
                                                      {$t(v.bf?.pv?.ini)}
                                                    </span>
                                                  </>
                                                ) : null}
                                              </span>
                                              <div
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '2px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    fontSize: '18px',
                                                    lineHeight: '24px',
                                                    fontWeight: '700',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.bf?.pv?.name)}
                                                </span>
                                                <span
                                                  style={{ fontSize: '12px', lineHeight: '16px', color: '#6b2bd9' }}
                                                >
                                                  {$t(v.bf?.pv?.tags)}
                                                </span>
                                              </div>
                                            </div>
                                            <span
                                              style={{
                                                fontSize: '12.5px',
                                                lineHeight: '18px',
                                                color: '#6b6b80',
                                                display: '-webkit-box',
                                                WebkitBoxOrient: 'vertical',
                                                WebkitLineClamp: '3',
                                                overflow: 'hidden',
                                              }}
                                            >
                                              {$t(v.bf?.pv?.desc)}
                                            </span>
                                            <span
                                              style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '4px',
                                                fontSize: '12.5px',
                                                fontWeight: '600',
                                                color: '#2563eb',
                                              }}
                                            >
                                              {'Đọc thêm'}
                                              <Ext $c={DS.Icon} name="chevron-down" />
                                            </span>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                              <span
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '6px',
                                                  height: '28px',
                                                  padding: '0 10px',
                                                  borderRadius: '8px',
                                                  background: '#f1f2f6',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="clock" />
                                                {'Mở cửa: 9h30 - 22h30'}
                                              </span>
                                              <span
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '6px',
                                                  height: '28px',
                                                  padding: '0 10px',
                                                  borderRadius: '8px',
                                                  background: '#f1f2f6',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                }}
                                              >
                                                <svg
                                                  width="14"
                                                  height="14"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  stroke-width="2"
                                                  stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                >
                                                  <path d="M3 9l1.5-5h15L21 9" />
                                                  <path d="M4 9v11h16V9" />
                                                  <path d="M9 20v-6h6v6" />
                                                </svg>
                                                {$t(v.bf?.pv?.chip)}
                                              </span>
                                            </div>
                                          </div>
                                        </div>
                                      </>
                                    ) : null}
                                    {v.bf?.pv?.layA ? (
                                      <>
                                        <div>
                                          {' '}
                                          <div
                                            style={$css(
                                              `position:relative;height:188px;background-color:#3b1a6b;background-image:${v.bf?.pv?.bannerBg ?? ''};background-size:cover;background-position:center`,
                                            )}
                                          >
                                            {v.bf?.pv?.hasBn ? (
                                              <>
                                                <img
                                                  src={v.bf?.pv?.bannerSrc}
                                                  alt=""
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block',
                                                  }}
                                                />
                                              </>
                                            ) : null}{' '}
                                            {v.bf?.pv?.hasDots ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    left: '0',
                                                    right: '0',
                                                    bottom: '62px',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    gap: '4px',
                                                  }}
                                                >
                                                  {$for(v, v.bf?.pv?.dots, 'd', (v) => (
                                                    <>
                                                      <button
                                                        type="button"
                                                        aria-label={v.d?.al}
                                                        onClick={v.d?.go}
                                                        style={$css(
                                                          `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                        )}
                                                      />
                                                    </>
                                                  ))}
                                                </div>
                                              </>
                                            ) : null}{' '}
                                            {v.bf?.pv?.notZma ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    top: '34px',
                                                    left: '12px',
                                                    right: '12px',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '999px',
                                                      background: 'rgba(20,20,30,.5)',
                                                      color: '#fff',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="arrow-left" />
                                                  </span>
                                                  <span style={{ display: 'flex', gap: '8px' }}>
                                                    <span
                                                      style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        width: '32px',
                                                        height: '32px',
                                                        borderRadius: '999px',
                                                        background: 'rgba(20,20,30,.5)',
                                                        color: '#fff',
                                                      }}
                                                    >
                                                      <svg
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="#fff"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                      >
                                                        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                        <path d="M16 6l-4-4-4 4" />
                                                        <path d="M12 2v13" />
                                                      </svg>
                                                    </span>
                                                    <span
                                                      style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        width: '32px',
                                                        height: '32px',
                                                        borderRadius: '999px',
                                                        background: 'rgba(20,20,30,.5)',
                                                        color: '#fff',
                                                      }}
                                                    >
                                                      <Ext $c={DS.Icon} name="house" />
                                                    </span>
                                                  </span>
                                                </div>
                                              </>
                                            ) : null}{' '}
                                          </div>{' '}
                                          <div
                                            style={{
                                              position: 'relative',
                                              margin: '-52px 12px 0',
                                              padding: '14px',
                                              borderRadius: '20px',
                                              background: '#fff',
                                              boxShadow: '0 8px 24px -10px rgba(40,10,80,.25)',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '12px',
                                            }}
                                          >
                                            {' '}
                                            <div
                                              style={{
                                                display: 'flex',
                                                gap: '12px',
                                                alignItems: 'center',
                                                minWidth: '0',
                                              }}
                                            >
                                              {' '}
                                              <span
                                                style={{
                                                  flex: 'none',
                                                  width: '60px',
                                                  height: '60px',
                                                  borderRadius: '14px',
                                                  border: '1px solid #ececf2',
                                                  background: '#fff',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  overflow: 'hidden',
                                                }}
                                              >
                                                {v.bf?.pv?.hasLogo ? (
                                                  <>
                                                    <img
                                                      src={v.bf?.pv?.logo}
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
                                                {v.bf?.pv?.noLogo ? (
                                                  <>
                                                    <span
                                                      style={{ fontSize: '18px', fontWeight: '700', color: '#6b2bd9' }}
                                                    >
                                                      {$t(v.bf?.pv?.ini)}
                                                    </span>
                                                  </>
                                                ) : null}
                                              </span>{' '}
                                              <div
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '2px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    fontSize: '18px',
                                                    lineHeight: '24px',
                                                    fontWeight: '700',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.bf?.pv?.name)}
                                                </span>
                                                <span
                                                  style={{ fontSize: '13px', lineHeight: '18px', color: '#6b2bd9' }}
                                                >
                                                  {$t(v.bf?.pv?.tags)}
                                                </span>
                                              </div>{' '}
                                            </div>{' '}
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                              <span
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '6px',
                                                  height: '28px',
                                                  padding: '0 10px',
                                                  borderRadius: '8px',
                                                  background: '#f1f2f6',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="clock" />
                                                {'Mở cửa: 9h30 - 22h30'}
                                              </span>
                                              <span
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '6px',
                                                  height: '28px',
                                                  padding: '0 10px',
                                                  borderRadius: '8px',
                                                  background: '#f1f2f6',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                }}
                                              >
                                                <svg
                                                  width="14"
                                                  height="14"
                                                  viewBox="0 0 24 24"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  stroke-width="2"
                                                  stroke-linecap="round"
                                                  stroke-linejoin="round"
                                                >
                                                  <path d="M3 9l1.5-5h15L21 9" />
                                                  <path d="M4 9v11h16V9" />
                                                  <path d="M9 20v-6h6v6" />
                                                </svg>
                                                {$t(v.bf?.pv?.chip)}
                                              </span>
                                            </div>{' '}
                                          </div>{' '}
                                        </div>
                                      </>
                                    ) : null}
                                    {v.bf?.pv?.layB ? (
                                      <>
                                        <div>
                                          {' '}
                                          <div
                                            style={$css(
                                              `position:relative;height:196px;background-color:#3b1a6b;background-image:${v.bf?.pv?.bannerBgB ?? ''};background-size:cover;background-position:center`,
                                            )}
                                          >
                                            {v.bf?.pv?.hasBn ? (
                                              <>
                                                <img
                                                  src={v.bf?.pv?.bannerSrc}
                                                  alt=""
                                                  style={{
                                                    position: 'absolute',
                                                    inset: '0',
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    display: 'block',
                                                  }}
                                                />
                                              </>
                                            ) : null}{' '}
                                            {v.bf?.pv?.hasDots ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    left: '0',
                                                    right: '0',
                                                    bottom: '8px',
                                                    display: 'flex',
                                                    justifyContent: 'center',
                                                    gap: '4px',
                                                  }}
                                                >
                                                  {$for(v, v.bf?.pv?.dots, 'd', (v) => (
                                                    <>
                                                      <button
                                                        type="button"
                                                        aria-label={v.d?.al}
                                                        onClick={v.d?.go}
                                                        style={$css(
                                                          `width:${v.d?.w ?? ''};height:6px;padding:0;border:none;border-radius:999px;background:${v.d?.bg ?? ''};cursor:pointer`,
                                                        )}
                                                      />
                                                    </>
                                                  ))}
                                                </div>
                                              </>
                                            ) : null}{' '}
                                            {v.bf?.pv?.notZma ? (
                                              <>
                                                <div
                                                  style={{
                                                    position: 'absolute',
                                                    top: '34px',
                                                    left: '12px',
                                                    right: '12px',
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '10px',
                                                      background: '#fff',
                                                      color: '#1a1a2e',
                                                      boxShadow: '0 2px 8px rgba(0,0,0,.18)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="arrow-left" />
                                                  </span>
                                                  <span
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '10px',
                                                      background: '#fff',
                                                      color: '#1a1a2e',
                                                      boxShadow: '0 2px 8px rgba(0,0,0,.18)',
                                                    }}
                                                  >
                                                    <svg
                                                      width="16"
                                                      height="16"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      stroke-width="2"
                                                      stroke-linecap="round"
                                                      stroke-linejoin="round"
                                                    >
                                                      <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
                                                      <path d="M16 6l-4-4-4 4" />
                                                      <path d="M12 2v13" />
                                                    </svg>
                                                  </span>
                                                </div>
                                              </>
                                            ) : null}{' '}
                                            <span
                                              style={{
                                                position: 'absolute',
                                                left: '14px',
                                                bottom: '12px',
                                                width: '68px',
                                                height: '68px',
                                                borderRadius: '14px',
                                                background: '#fff',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                overflow: 'hidden',
                                                boxShadow: '0 4px 14px rgba(0,0,0,.2)',
                                              }}
                                            >
                                              {v.bf?.pv?.hasLogo ? (
                                                <>
                                                  <img
                                                    src={v.bf?.pv?.logo}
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
                                              {v.bf?.pv?.noLogo ? (
                                                <>
                                                  <span
                                                    style={{ fontSize: '20px', fontWeight: '700', color: '#6b2bd9' }}
                                                  >
                                                    {$t(v.bf?.pv?.ini)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </span>{' '}
                                          </div>{' '}
                                          <div
                                            style={{
                                              padding: '14px 14px 4px',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '10px',
                                            }}
                                          >
                                            {' '}
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                fontSize: '21px',
                                                lineHeight: '28px',
                                                fontWeight: '700',
                                                overflowWrap: 'anywhere',
                                              }}
                                            >
                                              {$t(v.bf?.pv?.name)}
                                              <Ext $c={DS.Icon} name="chevron-right" />
                                            </span>{' '}
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                fontSize: '13px',
                                                color: '#4a4a5e',
                                              }}
                                            >
                                              {$t(v.bf?.pv?.chip)}
                                              <button
                                                type="button"
                                                onClick={v.bf?.pv?.goLocs}
                                                style={{
                                                  border: 'none',
                                                  background: 'none',
                                                  padding: '0',
                                                  font: 'inherit',
                                                  fontSize: '13px',
                                                  color: '#6b6b80',
                                                  textDecoration: 'underline',
                                                  cursor: 'pointer',
                                                }}
                                              >
                                                {'Danh sách'}
                                              </button>
                                            </span>{' '}
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                              <span
                                                style={{
                                                  height: '32px',
                                                  padding: '0 14px',
                                                  borderRadius: '999px',
                                                  border: '1px solid #cfcfdc',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  fontSize: '13px',
                                                  fontWeight: '600',
                                                }}
                                              >
                                                {'Chỉ đường'}
                                              </span>
                                              <span
                                                style={{
                                                  height: '32px',
                                                  padding: '0 14px',
                                                  borderRadius: '999px',
                                                  border: '1px solid #cfcfdc',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  fontSize: '13px',
                                                  fontWeight: '600',
                                                }}
                                              >
                                                {'Gọi điện'}
                                              </span>
                                            </div>{' '}
                                          </div>{' '}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    <div
                                      role="tablist"
                                      aria-label="Brand preview sections"
                                      style={{ display: 'flex', marginTop: '14px', borderBottom: '1px solid #ececf2' }}
                                    >
                                      {$for(v, v.bf?.pv?.tabs, 't', (v) => (
                                        <>
                                          <button
                                            type="button"
                                            role="tab"
                                            aria-selected={v.t?.sel}
                                            onClick={v.t?.go}
                                            style={$css(
                                              `flex:1;height:44px;border:none;background:none;font:inherit;font-size:13px;font-weight:${v.t?.fw ?? ''};color:${v.t?.fg ?? ''};border-bottom:2px solid ${v.t?.bd ?? ''};margin-bottom:-1px;cursor:pointer`,
                                            )}
                                          >
                                            {$t(v.t?.l)}
                                          </button>
                                        </>
                                      ))}
                                    </div>{' '}
                                    {v.bf?.pv?.isVC ? (
                                      <>
                                        <div
                                          data-ds-new="Layout 1: listing quà và ưu đãi dạng thẻ ticket cuộn ngang (16/12/2026)"
                                          style={{
                                            padding: '16px 16px 28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '12px',
                                          }}
                                        >
                                          {v.bf?.pv?.hasRw ? (
                                            <>
                                              <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '700' }}>
                                                {'Quà đổi'}
                                              </span>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  gap: '8px',
                                                  overflowX: 'auto',
                                                  scrollbarWidth: 'none',
                                                  MsOverflowStyle: 'none',
                                                  scrollSnapType: 'x proximity',
                                                  scrollPaddingLeft: '16px',
                                                  margin: '0 -16px',
                                                  padding: '2px 16px 4px',
                                                }}
                                              >
                                                {$for(v, v.bf?.pv?.rw, 'r', (v) => (
                                                  <>
                                                    <div
                                                      style={{
                                                        flex: 'none',
                                                        width: '116px',
                                                        scrollSnapAlign: 'start',
                                                        position: 'relative',
                                                        border: '1px solid #e6e6ee',
                                                        borderRadius: '14px',
                                                        background: '#fff',
                                                        padding: '6px 6px 8px',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '8px',
                                                      }}
                                                    >
                                                      <span
                                                        style={{
                                                          position: 'relative',
                                                          display: 'flex',
                                                          alignItems: 'center',
                                                          justifyContent: 'center',
                                                          height: '100px',
                                                          borderRadius: '10px',
                                                          background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                                          fontSize: '22px',
                                                          fontWeight: '700',
                                                          color: '#6b2bd9',
                                                        }}
                                                      >
                                                        {$t(v.bf?.pv?.ini)}
                                                      </span>
                                                      <span
                                                        style={{
                                                          position: 'absolute',
                                                          left: '-6px',
                                                          top: '112px',
                                                          width: '10px',
                                                          height: '10px',
                                                          borderRadius: '999px',
                                                          background: '#fff',
                                                          border: '1px solid #e6e6ee',
                                                          clipPath: 'inset(0 0 0 50%)',
                                                        }}
                                                      />
                                                      <span
                                                        style={{
                                                          position: 'absolute',
                                                          right: '-6px',
                                                          top: '112px',
                                                          width: '10px',
                                                          height: '10px',
                                                          borderRadius: '999px',
                                                          background: '#fff',
                                                          border: '1px solid #e6e6ee',
                                                          clipPath: 'inset(0 50% 0 0)',
                                                        }}
                                                      />
                                                      <span
                                                        style={{
                                                          padding: '0 2px',
                                                          fontSize: '12.5px',
                                                          lineHeight: '17px',
                                                          fontWeight: '600',
                                                          display: '-webkit-box',
                                                          WebkitBoxOrient: 'vertical',
                                                          WebkitLineClamp: '2',
                                                          overflow: 'hidden',
                                                          minHeight: '34px',
                                                        }}
                                                      >
                                                        {$t(v.r?.name)}
                                                      </span>
                                                      <span
                                                        style={{
                                                          padding: '0 2px',
                                                          fontSize: '12.5px',
                                                          lineHeight: '16px',
                                                          fontWeight: '700',
                                                          color: '#6b2bd9',
                                                          whiteSpace: 'nowrap',
                                                          overflow: 'hidden',
                                                          textOverflow: 'ellipsis',
                                                        }}
                                                      >
                                                        {$t(v.r?.cost)}
                                                      </span>
                                                    </div>
                                                  </>
                                                ))}
                                              </div>
                                            </>
                                          ) : null}
                                          {v.bf?.pv?.hasOf ? (
                                            <>
                                              <span
                                                style={{
                                                  fontSize: '16px',
                                                  lineHeight: '22px',
                                                  fontWeight: '700',
                                                  marginTop: '4px',
                                                }}
                                              >
                                                {'Ưu đãi'}
                                              </span>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  gap: '8px',
                                                  overflowX: 'auto',
                                                  scrollbarWidth: 'none',
                                                  MsOverflowStyle: 'none',
                                                  scrollSnapType: 'x proximity',
                                                  scrollPaddingLeft: '16px',
                                                  margin: '0 -16px',
                                                  padding: '2px 16px 4px',
                                                }}
                                              >
                                                {$for(v, v.bf?.pv?.of, 'o', (v) => (
                                                  <>
                                                    <div
                                                      style={{
                                                        flex: 'none',
                                                        width: '116px',
                                                        scrollSnapAlign: 'start',
                                                        position: 'relative',
                                                        border: '1px solid #e6e6ee',
                                                        borderRadius: '14px',
                                                        background: '#fff',
                                                        padding: '6px 6px 8px',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '8px',
                                                      }}
                                                    >
                                                      <span
                                                        style={{
                                                          position: 'relative',
                                                          display: 'flex',
                                                          alignItems: 'center',
                                                          justifyContent: 'center',
                                                          height: '100px',
                                                          borderRadius: '10px',
                                                          background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                                          fontSize: '22px',
                                                          fontWeight: '700',
                                                          color: '#6b2bd9',
                                                        }}
                                                      >
                                                        {$t(v.bf?.pv?.ini)}
                                                      </span>
                                                      <span
                                                        style={{
                                                          position: 'absolute',
                                                          left: '-6px',
                                                          top: '112px',
                                                          width: '10px',
                                                          height: '10px',
                                                          borderRadius: '999px',
                                                          background: '#fff',
                                                          border: '1px solid #e6e6ee',
                                                          clipPath: 'inset(0 0 0 50%)',
                                                        }}
                                                      />
                                                      <span
                                                        style={{
                                                          position: 'absolute',
                                                          right: '-6px',
                                                          top: '112px',
                                                          width: '10px',
                                                          height: '10px',
                                                          borderRadius: '999px',
                                                          background: '#fff',
                                                          border: '1px solid #e6e6ee',
                                                          clipPath: 'inset(0 50% 0 0)',
                                                        }}
                                                      />
                                                      <span
                                                        style={{
                                                          padding: '0 2px',
                                                          fontSize: '12.5px',
                                                          lineHeight: '17px',
                                                          fontWeight: '600',
                                                          display: '-webkit-box',
                                                          WebkitBoxOrient: 'vertical',
                                                          WebkitLineClamp: '2',
                                                          overflow: 'hidden',
                                                          minHeight: '34px',
                                                        }}
                                                      >
                                                        {$t(v.o?.name)}
                                                      </span>
                                                      <span
                                                        style={{
                                                          padding: '0 2px',
                                                          fontSize: '12.5px',
                                                          lineHeight: '16px',
                                                          fontWeight: '700',
                                                          color: '#6b2bd9',
                                                          whiteSpace: 'nowrap',
                                                          overflow: 'hidden',
                                                          textOverflow: 'ellipsis',
                                                        }}
                                                      >
                                                        {$t(v.o?.benefit)}
                                                      </span>
                                                    </div>
                                                  </>
                                                ))}
                                              </div>
                                            </>
                                          ) : null}
                                          {v.bf?.pv?.noV ? (
                                            <>
                                              <div
                                                style={{
                                                  padding: '28px 12px',
                                                  border: '1px dashed #d9d9e3',
                                                  borderRadius: '14px',
                                                  textAlign: 'center',
                                                  fontSize: '13px',
                                                  color: '#6b6b80',
                                                }}
                                              >
                                                {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                              </div>
                                            </>
                                          ) : null}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.bf?.pv?.isVA ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '16px 14px 28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '12px',
                                          }}
                                        >
                                          {' '}
                                          {v.bf?.pv?.hasRw ? (
                                            <>
                                              <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '700' }}>
                                                {'Quà đổi'}
                                              </span>
                                              {$for(v, v.bf?.pv?.rw, 'r', (v) => (
                                                <>
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'space-between',
                                                      gap: '10px',
                                                      padding: '12px',
                                                      border: '1px solid #ececf2',
                                                      borderRadius: '14px',
                                                    }}
                                                  >
                                                    <span
                                                      style={{
                                                        minWidth: '0',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '2px',
                                                      }}
                                                    >
                                                      <span
                                                        style={{
                                                          fontSize: '13px',
                                                          lineHeight: '18px',
                                                          fontWeight: '600',
                                                        }}
                                                      >
                                                        {$t(v.r?.name)}
                                                      </span>
                                                      <span style={{ fontSize: '12px', color: '#6b6b80' }}>
                                                        {$t(v.r?.type)}
                                                      </span>
                                                    </span>
                                                    <span
                                                      style={{
                                                        flex: 'none',
                                                        fontSize: '13px',
                                                        fontWeight: '700',
                                                        color: '#6b2bd9',
                                                      }}
                                                    >
                                                      {$t(v.r?.cost)}
                                                    </span>
                                                  </div>
                                                </>
                                              ))}
                                            </>
                                          ) : null}{' '}
                                          {v.bf?.pv?.hasOf ? (
                                            <>
                                              <span
                                                style={{
                                                  fontSize: '16px',
                                                  lineHeight: '22px',
                                                  fontWeight: '700',
                                                  marginTop: '4px',
                                                }}
                                              >
                                                {'Ưu đãi'}
                                              </span>
                                              {$for(v, v.bf?.pv?.of, 'o', (v) => (
                                                <>
                                                  <div
                                                    style={{
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '2px',
                                                      padding: '12px',
                                                      border: '1px solid #ececf2',
                                                      borderRadius: '14px',
                                                    }}
                                                  >
                                                    <span
                                                      style={{
                                                        fontSize: '13px',
                                                        lineHeight: '18px',
                                                        fontWeight: '600',
                                                      }}
                                                    >
                                                      {$t(v.o?.name)}
                                                    </span>
                                                    <span
                                                      style={{ fontSize: '12px', color: '#6b2bd9', fontWeight: '600' }}
                                                    >
                                                      {$t(v.o?.benefit)}
                                                    </span>
                                                    <span style={{ fontSize: '12px', color: '#6b6b80' }}>
                                                      <>
                                                        {'HSD: '}
                                                        {$t(v.o?.valid)}
                                                      </>
                                                    </span>
                                                  </div>
                                                </>
                                              ))}
                                            </>
                                          ) : null}{' '}
                                          {v.bf?.pv?.noV ? (
                                            <>
                                              <div
                                                style={{
                                                  padding: '28px 12px',
                                                  border: '1px dashed #d9d9e3',
                                                  borderRadius: '14px',
                                                  textAlign: 'center',
                                                  fontSize: '13px',
                                                  color: '#6b6b80',
                                                }}
                                              >
                                                {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                              </div>
                                            </>
                                          ) : null}{' '}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.bf?.pv?.isVB ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '16px 14px 28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '12px',
                                          }}
                                        >
                                          {' '}
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                            }}
                                          >
                                            <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '700' }}>
                                              {'Voucher thương hiệu'}
                                            </span>
                                            <span style={{ fontSize: '13px', fontWeight: '600', color: '#2f6df0' }}>
                                              {'Tất cả'}
                                            </span>
                                          </div>{' '}
                                          {$for(v, v.bf?.pv?.vb, 'v', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '12px',
                                                  padding: '10px',
                                                  border: '1px solid #e3e3ec',
                                                  borderRadius: '14px',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    flex: 'none',
                                                    width: '60px',
                                                    height: '60px',
                                                    borderRadius: '10px',
                                                    background: 'linear-gradient(135deg,#efe6ff,#d9c7fa)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '18px',
                                                    fontWeight: '700',
                                                    color: '#6b2bd9',
                                                    borderRight: '1px dashed #cfcfdc',
                                                  }}
                                                >
                                                  {$t(v.bf?.pv?.ini)}
                                                </span>
                                                <span
                                                  style={{
                                                    minWidth: '0',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '3px',
                                                  }}
                                                >
                                                  <span
                                                    style={{ fontSize: '13px', lineHeight: '18px', fontWeight: '500' }}
                                                  >
                                                    {$t(v.v?.name)}
                                                  </span>
                                                  <span
                                                    style={{ fontSize: '13px', fontWeight: '700', color: '#6b2bd9' }}
                                                  >
                                                    {$t(v.v?.price)}
                                                  </span>
                                                </span>
                                              </div>
                                            </>
                                          ))}{' '}
                                          {v.bf?.pv?.noV ? (
                                            <>
                                              <div
                                                style={{
                                                  padding: '28px 12px',
                                                  border: '1px dashed #d9d9e3',
                                                  borderRadius: '14px',
                                                  textAlign: 'center',
                                                  fontSize: '13px',
                                                  color: '#6b6b80',
                                                }}
                                              >
                                                {'Chưa có quà hoặc ưu đãi nào gắn với brand này.'}
                                              </div>
                                            </>
                                          ) : null}{' '}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.bf?.pv?.isL ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '16px 14px 28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '12px',
                                          }}
                                        >
                                          {' '}
                                          <div
                                            style={{
                                              display: 'flex',
                                              gap: '10px',
                                              padding: '12px',
                                              borderRadius: '14px',
                                              background: '#eaf3fd',
                                              fontSize: '12px',
                                              lineHeight: '18px',
                                              color: '#4a5a70',
                                            }}
                                          >
                                            <svg
                                              width="18"
                                              height="18"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              stroke-width="2"
                                              stroke-linecap="round"
                                              stroke-linejoin="round"
                                            >
                                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                              <circle cx="12" cy="10" r="3" />
                                            </svg>
                                            <span>
                                              {
                                                'Mỗi voucher có thể có địa điểm áp dụng riêng. Bấm vào voucher bạn muốn đổi để xem địa điểm áp dụng.'
                                              }
                                            </span>
                                          </div>{' '}
                                          <div
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                            }}
                                          >
                                            <span style={{ fontSize: '16px', fontWeight: '700' }}>{'Địa điểm'}</span>
                                            <span style={{ fontSize: '12px', color: '#6b6b80' }}>
                                              {$t(v.bf?.pv?.locCount)}
                                            </span>
                                          </div>{' '}
                                          {$for(v, v.bf?.pv?.locs, 'l', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  gap: '10px',
                                                  padding: '10px 0',
                                                  borderBottom: '1px solid #ececf2',
                                                }}
                                              >
                                                <span style={{ flex: 'none', display: 'flex', color: '#6b6b80' }}>
                                                  <svg
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                  >
                                                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                                                    <circle cx="12" cy="10" r="3" />
                                                  </svg>
                                                </span>
                                                <span
                                                  style={{
                                                    minWidth: '0',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '2px',
                                                  }}
                                                >
                                                  <span style={{ fontSize: '13px', fontWeight: '600' }}>
                                                    {$t(v.l?.name)}
                                                  </span>
                                                  <span
                                                    style={{ fontSize: '12px', lineHeight: '17px', color: '#6b6b80' }}
                                                  >
                                                    {$t(v.l?.addr)}
                                                  </span>
                                                </span>
                                              </div>
                                            </>
                                          ))}{' '}
                                          {v.bf?.pv?.noLocs ? (
                                            <>
                                              <div
                                                style={{
                                                  padding: '24px 12px',
                                                  border: '1px dashed #d9d9e3',
                                                  borderRadius: '14px',
                                                  textAlign: 'center',
                                                  fontSize: '13px',
                                                  color: '#6b6b80',
                                                }}
                                              >
                                                {$t(v.bf?.pv?.noLocT)}
                                              </div>
                                            </>
                                          ) : null}{' '}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.bf?.pv?.isA ? (
                                      <>
                                        <div
                                          style={{
                                            padding: '16px 14px 28px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                          }}
                                        >
                                          <span style={{ fontSize: '16px', fontWeight: '700' }}>
                                            {'Thông tin thương hiệu'}
                                          </span>
                                          <p
                                            style={$css(
                                              `margin:0;font-size:14px;line-height:22px;color:${v.bf?.pv?.aboutFg ?? ''};white-space:pre-line`,
                                            )}
                                          >
                                            {$t(v.bf?.pv?.about)}
                                          </p>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                  </div>{' '}
                                </div>
                              </div>
                            </div>{' '}
                            <span style={{ fontSize: '12px', lineHeight: '18px', color: 'var(--muted-foreground)' }}>
                              {'Giờ mở cửa và hashtag là dữ liệu mẫu, chưa có trường nhập trong brand.'}
                            </span>
                          </aside>
                        </>
                      ) : null}
                    </div>
                  </div>{' '}
                  <div
                    data-ub-dw-foot=""
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '10px',
                      padding: '16px 28px',
                      boxShadow: '0 -10px 24px -14px rgba(15,23,42,.22)',
                      position: 'relative',
                      zIndex: '2',
                    }}
                  >
                    {v.bf?.hasSaveErr ? (
                      <>
                        <div
                          role="alert"
                          style={{
                            flexBasis: '100%',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '12px 14px',
                            borderRadius: '16px',
                            background: 'var(--status-danger-bg)',
                            color: 'var(--status-danger-fg)',
                            fontSize: '14px',
                            lineHeight: '20px',
                          }}
                        >
                          <Ext $c={DS.Icon} name="circle-alert" />
                          <span>{$t(v.bf?.saveErr)}</span>
                        </div>
                      </>
                    ) : null}
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="outline"
                      disabled={v.bf?.busy}
                      onClick={v.bf?.back}
                      style={{ height: '44px', borderRadius: '999px', padding: '0 20px' }}
                    >
                      {$t(v.bf?.backL)}
                    </button>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="default"
                      disabled={v.bf?.busy}
                      onClick={v.bf?.next}
                      style={{ height: '44px', borderRadius: '999px', padding: '0 24px' }}
                    >
                      {$t(v.bf?.nextL)}
                    </button>
                  </div>
                </aside>
                {v.bf?.ask ? (
                  <>
                    <div
                      style={{
                        position: 'fixed',
                        inset: '0',
                        zIndex: '80',
                        background: 'rgba(0,0,0,.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '16px',
                      }}
                    >
                      <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="bfq-t"
                        aria-describedby="bfq-d"
                        style={{
                          width: 'min(440px,100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
                          padding: '24px',
                          borderRadius: '20px',
                          background: 'var(--background,#FFFFFF)',
                          border: '1px solid var(--border)',
                          boxShadow: 'var(--shadow-lg)',
                          color: 'var(--foreground)',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span id="bfq-t" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: '600' }}>
                            {'Discard your changes?'}
                          </span>
                          <span
                            id="bfq-d"
                            style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                          >
                            {'You have unsaved changes to this brand page. If you close now, they will be lost.'}
                          </span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px' }}>
                          <button type="button" data-slot="button" data-variant="destructive" onClick={v.bf?.discard}>
                            {'Discard changes'}
                          </button>
                          <button type="button" data-slot="button" data-variant="outline" onClick={v.bf?.keep}>
                            {'Keep editing'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            {v.hasToast ? (
              <>
                <div
                  data-ub-toast=""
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
          </div>,
        ]}
      </Ext>
    </>
  );
}
