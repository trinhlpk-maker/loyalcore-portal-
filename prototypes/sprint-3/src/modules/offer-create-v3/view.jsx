// Generated from offer-create-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import head1 from './head-1.css?raw';
import head2 from './head-2.css?raw';

const HEAD = [
  { tag: 'TITLE', i: 0, attrs: {}, text: 'New Offer' },
  { tag: 'STYLE', i: 1, attrs: {}, text: head1 },
  { tag: 'STYLE', i: 2, attrs: { 'data-ub-dw-kit': '' }, text: head2 },
];
const P0 = $pseudo('hover', 'border-color:var(--primary)');
const P1 = $pseudo('hover', 'background:var(--background);color:var(--foreground)');
const P2 = $pseudo('hover', 'background:var(--muted)');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function OfferCreateV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext $c={$g(v.shellName)} view="admin" active="offers" dark={v.dark} onToggleDark={v.toggleDark}>
        {[
          <div
            key={0}
            aria-hidden="true"
            style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
          />,
          <aside
            key={1}
            data-side="right"
            data-slot="sheet-content"
            data-ub-drawer="md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="oc-t"
            data-screen-label="New offer"
            style={$css(
              `position:fixed;z-index:71;top:12px;right:12px;bottom:12px;width:${v.dw ?? ''};display:flex;flex-direction:column;border-radius:28px;background:var(--background,#FFFFFF);border:1px solid var(--border);color:var(--foreground);box-shadow:var(--shadow-lg);overflow:hidden;max-width:none;height:auto;gap:0;border-left:1px solid var(--border)`,
            )}
          >
            {' '}
            <div
              data-ub-dw-head=""
              style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '12px', padding: '24px 28px 20px' }}
            >
              <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  id="oc-t"
                  style={{
                    flex: '0 1 auto',
                    minWidth: '0',
                    fontSize: '22px',
                    lineHeight: '30px',
                    fontWeight: '600',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {$t(v.hTitle)}
                </span>
                <span
                  data-info-tip={v.hDesc}
                  tabindex="0"
                  role="img"
                  aria-label={v.hDesc}
                  style={{
                    flex: 'none',
                    width: '16px',
                    height: '16px',
                    overflow: 'hidden',
                    display: 'inline-flex',
                    color: 'var(--muted-foreground)',
                    cursor: 'help',
                  }}
                >
                  <Ext $c={DS.Icon} name="info" />
                </span>
                {v.isBuild ? (
                  <>
                    <span
                      style={{
                        flex: 'none',
                        height: '24px',
                        padding: '0 10px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: '600',
                        whiteSpace: 'nowrap',
                        background: 'color-mix(in oklab, var(--primary) 10%, var(--card))',
                        color: 'var(--primary)',
                      }}
                    >
                      <Ext $c={DS.Icon} name={v.modeIcon} />
                      {$t(v.modeChip)}
                    </span>
                  </>
                ) : null}
              </div>
              <button
                type="button"
                data-slot="button"
                data-variant="ghost"
                aria-label="Close"
                title="Close"
                onClick={v.close}
                style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
              >
                <Ext $c={DS.Icon} name="x" />
              </button>
            </div>{' '}
            {v.isBuild ? (
              <>
                <div
                  style={{
                    flex: 'none',
                    width: '100%',
                    overflowX: 'auto',
                    padding: '12px 24px',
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
                    {$for(v, v.steps, 's', (v) => (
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
                            <span data-slot="stepper-indicator" style={$css(v.s?.ind)}>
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
                </div>
              </>
            ) : null}{' '}
            <div
              data-oc-scroll=""
              style={{
                flex: '1',
                minHeight: '0',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                padding: '24px 28px 28px',
              }}
            >
              {v.isStart ? (
                <>
                  {' '}
                  <div
                    role="radiogroup"
                    aria-label="How to start"
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '12px' }}
                  >
                    {' '}
                    {$for(v, v.methods, 'm', (v) => (
                      <>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={v.m?.on}
                          onClick={v.m?.go}
                          style={$css(
                            `position:relative;overflow:hidden;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-height:140px;box-sizing:border-box;padding:16px 18px;border-radius:20px;border:1.5px solid ${v.m?.bd2 ?? ''};background:${v.m?.bg2 ?? ''};box-shadow:0 1px 2px rgba(30,10,60,.04),0 10px 24px -20px rgba(80,20,160,.45);cursor:pointer;text-align:left;font:inherit;color:var(--foreground)`,
                          )}
                          className={$cx(undefined, P0)}
                        >
                          {' '}
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              justifyContent: 'space-between',
                              gap: '12px',
                              width: '100%',
                            }}
                          >
                            <span style={{ fontSize: '16px', lineHeight: '22px', fontWeight: '600' }}>
                              {$t(v.m?.t)}
                            </span>
                            <span
                              aria-hidden="true"
                              data-slot="radio-group-item"
                              data-state={v.m?.st}
                              style={$css(
                                `flex:none;margin-top:2px;width:18px;height:18px;box-sizing:border-box;border-radius:999px;border:1.5px solid ${v.m?.dot ?? ''};background:var(--card);display:flex;align-items:center;justify-content:center`,
                              )}
                            >
                              <span
                                style={$css(`width:8px;height:8px;border-radius:999px;background:${v.m?.dotIn ?? ''}`)}
                              />
                            </span>
                          </span>
                          <span
                            data-no-desc-tip=""
                            style={{
                              maxWidth: '58%',
                              fontSize: '13px',
                              lineHeight: '18px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {$t(v.m?.ds)}
                          </span>
                          <img
                            src={v.m?.ill}
                            alt=""
                            aria-hidden="true"
                            width="124"
                            height="104"
                            style={{
                              position: 'absolute',
                              right: '-12px',
                              bottom: '-22px',
                              width: '124px',
                              height: '104px',
                              transform: 'rotate(-14deg)',
                              transformOrigin: '50% 50%',
                              pointerEvents: 'none',
                            }}
                          />{' '}
                        </button>
                      </>
                    ))}{' '}
                  </div>{' '}
                  {v.mImport ? (
                    <>
                      {' '}
                      <section
                        aria-label="Import offers"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
                          padding: '22px 24px',
                          borderRadius: '24px',
                          background: 'var(--glass-bg, var(--card))',
                          border: '1px solid var(--border)',
                        }}
                      >
                        {' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' }}>
                          <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                            {'Upload an offer file'}
                          </span>
                          <span
                            data-info-tip="Each row becomes one offer. Rows with errors are skipped; fix them in the file and import again."
                            tabindex="0"
                            role="img"
                            aria-label="Each row becomes one offer. Rows with errors are skipped; fix them in the file and import again."
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flex: 'none',
                              width: '18px',
                              height: '18px',
                              borderRadius: '999px',
                              color: 'var(--muted-foreground)',
                              cursor: 'help',
                            }}
                          >
                            <Ext $c={DS.Icon} name="info" />
                          </span>
                          <span style={{ flex: '1' }} />
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            data-size="sm"
                            onClick={v.imp?.tpl}
                            style={{ borderRadius: '999px', padding: '0 12px', gap: '6px' }}
                          >
                            <Ext $c={DS.Icon} name="download" />
                            {'Download template'}
                          </button>
                        </div>{' '}
                        {v.imp?.none ? (
                          <>
                            <button
                              type="button"
                              onClick={v.imp?.pick}
                              style={$css(
                                `display:flex;flex-direction:column;align-items:center;gap:8px;padding:36px 24px;border-radius:20px;border:1.5px dashed ${v.imp?.bd ?? ''};background:var(--card);font:inherit;color:var(--foreground);cursor:pointer`,
                              )}
                              className={$cx(undefined, P0)}
                            >
                              <span aria-hidden="true" style={{ display: 'flex', color: 'var(--primary)' }}>
                                <Ext $c={DS.Icon} name="upload" />
                              </span>
                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Click or drag a file here'}</span>
                              <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                {'CSV or XLSX · up to 500 rows · 10 MB'}
                              </span>
                            </button>
                          </>
                        ) : null}{' '}
                        {v.imp?.err ? (
                          <>
                            <span role="alert" style={{ fontSize: '13px', color: 'var(--status-danger-fg)' }}>
                              {'Choose a file to import.'}
                            </span>
                          </>
                        ) : null}{' '}
                        {v.imp?.has ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px 14px',
                                borderRadius: '16px',
                                border: '1px solid var(--border)',
                                background: 'var(--card)',
                              }}
                            >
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
                                  background: 'color-mix(in oklab, var(--primary) 12%, var(--card))',
                                  color: 'var(--primary)',
                                }}
                              >
                                <Ext $c={DS.Icon} name="file-text" />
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
                                <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.imp?.name)}</span>
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.imp?.meta)}
                                </span>
                              </span>
                              <button
                                type="button"
                                data-slot="button"
                                data-variant="ghost"
                                data-size="icon"
                                onClick={v.imp?.remove}
                                aria-label="Remove file"
                                title="Remove file"
                                style={{ width: '36px', height: '36px', borderRadius: '999px' }}
                              >
                                <Ext $c={DS.Icon} name="x" />
                              </button>
                            </div>
                          </>
                        ) : null}{' '}
                        {v.imp?.checked ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                              {$for(v, v.imp?.chips, 'c', (v) => (
                                <>
                                  <span
                                    style={$css(
                                      `height:26px;padding:0 10px;display:inline-flex;align-items:center;gap:6px;border-radius:999px;font-size:12px;font-weight:600;background:var(--status-${v.c?.tone ?? ''}-bg);color:var(--status-${v.c?.tone ?? ''}-fg);border:1px solid var(--status-${v.c?.tone ?? ''}-border)`,
                                    )}
                                  >
                                    <span
                                      style={$css(
                                        `width:6px;height:6px;border-radius:999px;background:var(--status-${v.c?.tone ?? ''}-dot)`,
                                      )}
                                    />
                                    {$t(v.c?.t)}
                                  </span>
                                </>
                              ))}
                            </div>{' '}
                            <div
                              data-slot="table-container"
                              style={{
                                overflowX: 'auto',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                background: 'var(--background)',
                              }}
                            >
                              <table
                                data-slot="table"
                                style={{
                                  width: '100%',
                                  minWidth: '640px',
                                  borderCollapse: 'collapse',
                                  fontSize: '13px',
                                }}
                              >
                                <thead data-slot="table-header">
                                  <tr
                                    data-slot="table-row"
                                    style={{ textAlign: 'left', color: 'var(--muted-foreground)', fontSize: '12px' }}
                                  >
                                    <th data-slot="table-head" style={{ padding: '10px 14px', fontWeight: '500' }}>
                                      {'Row'}
                                    </th>
                                    <th data-slot="table-head" style={{ padding: '10px 12px', fontWeight: '500' }}>
                                      {'Offer title'}
                                    </th>
                                    <th data-slot="table-head" style={{ padding: '10px 12px', fontWeight: '500' }}>
                                      {'Merchant'}
                                    </th>
                                    <th data-slot="table-head" style={{ padding: '10px 12px', fontWeight: '500' }}>
                                      {'Benefit'}
                                    </th>
                                    <th data-slot="table-head" style={{ padding: '10px 12px', fontWeight: '500' }}>
                                      {'Valid'}
                                    </th>
                                    <th
                                      data-slot="table-head"
                                      style={{ padding: '10px 14px 10px 12px', fontWeight: '500' }}
                                    >
                                      {'Check'}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.imp?.rows, 'r', (v) => (
                                    <>
                                      <tr data-slot="table-row">
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 14px',
                                            borderTop: '1px solid var(--border)',
                                            fontVariantNumeric: 'tabular-nums',
                                            color: 'var(--muted-foreground)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.r?.n)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 12px',
                                            borderTop: '1px solid var(--border)',
                                            fontWeight: '500',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.r?.t)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.r?.m)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          {$t(v.r?.b)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'nowrap',
                                            fontVariantNumeric: 'tabular-nums',
                                          }}
                                        >
                                          {$t(v.r?.v)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '10px 14px 10px 12px',
                                            borderTop: '1px solid var(--border)',
                                            whiteSpace: 'normal',
                                          }}
                                        >
                                          <span
                                            style={$css(
                                              `display:inline-flex;align-items:center;gap:6px;font-weight:600;color:var(--status-${v.r?.tone ?? ''}-fg)`,
                                            )}
                                          >
                                            <span
                                              style={$css(
                                                `width:6px;height:6px;border-radius:999px;background:var(--status-${v.r?.tone ?? ''}-dot)`,
                                              )}
                                            />
                                            {$t(v.r?.st)}
                                          </span>
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                            </div>{' '}
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                              <span style={{ fontSize: '13px', fontWeight: '600' }}>{'Create offers as'}</span>
                              <div
                                role="radiogroup"
                                aria-label="Create offers as"
                                style={{
                                  display: 'inline-flex',
                                  gap: '4px',
                                  padding: '4px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                }}
                              >
                                {$for(v, v.imp?.as, 'o', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="radio"
                                      aria-checked={v.o?.on}
                                      onClick={v.o?.go}
                                      style={$css(
                                        `height:32px;padding:0 14px;border:none;border-radius:999px;background:${v.o?.pbg ?? ''};box-shadow:${v.o?.psh ?? ''};color:${v.o?.pfg ?? ''};font:inherit;font-size:13px;font-weight:600;cursor:pointer`,
                                      )}
                                    >
                                      {$t(v.o?.t)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                          </>
                        ) : null}{' '}
                      </section>{' '}
                    </>
                  ) : null}{' '}
                  {v.mTpl ? (
                    <>
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          padding: '16px 18px',
                          borderRadius: '20px',
                          background: 'var(--glass-bg, var(--card))',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{ display: 'flex', color: 'var(--muted-foreground)', marginTop: '2px' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600' }}>
                            {'Next, connect a partner system and pick an offer'}
                          </span>
                          <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                            {
                              'Enter the App ID and secret, test the connection, then choose the offer to bring in. You can change every field before you submit.'
                            }
                          </span>
                        </span>
                      </div>{' '}
                    </>
                  ) : null}{' '}
                  {v.mScratch ? (
                    <>
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px',
                          padding: '16px 18px',
                          borderRadius: '20px',
                          background: 'var(--glass-bg, var(--card))',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{ display: 'flex', color: 'var(--muted-foreground)', marginTop: '2px' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600' }}>{'Every field starts empty'}</span>
                          <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                            {'Nothing is pre-selected. Use this when the offer does not look like any template.'}
                          </span>
                        </span>
                      </div>{' '}
                    </>
                  ) : null}
                </>
              ) : null}
              {v.isGen ? (
                <>
                  {' '}
                  <div
                    role="status"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '72px 24px',
                      borderRadius: '28px',
                      background: 'var(--glass-bg, var(--card))',
                      border: '1px solid var(--border)',
                      textAlign: 'center',
                    }}
                  >
                    {' '}
                    <span
                      aria-hidden="true"
                      className="cc-spin"
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '999px',
                        border: '3px solid color-mix(in oklab, var(--primary) 20%, var(--muted))',
                        borderTopColor: 'var(--primary)',
                        animation: 'ccspin .9s linear infinite',
                      }}
                    />{' '}
                    <span style={{ fontSize: '20px', lineHeight: '28px', fontWeight: '600' }}>
                      {'Checking your file…'}
                    </span>{' '}
                    <span
                      style={{
                        maxWidth: '520px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      {'Reading every row and checking merchants, dates and required fields.'}
                    </span>{' '}
                  </div>
                </>
              ) : null}
              {v.isBuild ? (
                <>
                  {' '}
                  {v.fill?.has ? (
                    <>
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'flex-start',
                          gap: '12px 16px',
                          padding: '14px 18px',
                          borderRadius: '20px',
                          border: '1px solid color-mix(in oklab, var(--primary) 30%, var(--border))',
                          background: 'color-mix(in oklab, var(--primary) 6%, var(--card))',
                        }}
                      >
                        {' '}
                        <span
                          aria-hidden="true"
                          style={$css(
                            `width:32px;height:32px;flex:none;border-radius:10px;display:flex;align-items:center;justify-content:center;background:${v.fill?.ibg ?? ''};color:${v.fill?.ifg ?? ''}`,
                          )}
                        >
                          <Ext $c={DS.Icon} name={v.fill?.icon} />
                        </span>{' '}
                        <span
                          style={{
                            flex: '1 1 320px',
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                          }}
                        >
                          <span style={{ fontSize: '14px', lineHeight: '20px', fontWeight: '600' }}>
                            {$t(v.fill?.t)}
                          </span>
                          <span style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}>
                            {$t(v.fill?.d)}
                          </span>
                          {v.fill?.hasPrompt ? (
                            <>
                              <span
                                style={{
                                  fontSize: '13px',
                                  lineHeight: '19px',
                                  fontStyle: 'italic',
                                  color: 'var(--foreground)',
                                }}
                              >
                                <>
                                  {'“'}
                                  {$t(v.fill?.prompt)}
                                  {'”'}
                                </>
                              </span>
                            </>
                          ) : null}
                        </span>{' '}
                        {v.fill?.hasNeed ? (
                          <>
                            <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
                              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--status-warning-fg)' }}>
                                {'Still needed'}
                              </span>
                              {$for(v, v.fill?.need, 'n', (v) => (
                                <>
                                  <button
                                    type="button"
                                    onClick={v.n?.go}
                                    style={{
                                      height: '26px',
                                      padding: '0 10px',
                                      borderRadius: '999px',
                                      border: '1px solid var(--status-warning-border)',
                                      background: 'var(--status-warning-bg)',
                                      color: 'var(--status-warning-fg)',
                                      font: 'inherit',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {$t(v.n?.t)}
                                  </button>
                                </>
                              ))}
                            </span>
                          </>
                        ) : null}{' '}
                      </div>{' '}
                    </>
                  ) : null}{' '}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '24px' }}>
                    {' '}
                    <div
                      style={{
                        flex: '1.6 1 480px',
                        minWidth: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                      }}
                    >
                      {' '}
                      {v.showSrc ? (
                        <>
                          {' '}
                          <section
                            aria-label="Source"
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px',
                              padding: '0',
                            }}
                          >
                            {' '}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                                {$t(v.srcTitle)}
                              </span>
                              <span
                                data-info-tip={v.srcTip}
                                tabindex="0"
                                role="img"
                                aria-label={v.srcTip}
                                style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                              >
                                <Ext $c={DS.Icon} name="info" />
                              </span>
                            </div>{' '}
                            {v.srcConn ? (
                              <>
                                <div
                                  data-oc-con=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {'Partner system'}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {'Pick the system to fetch offers from.'}
                                    </span>
                                  </div>
                                  <div
                                    role="radiogroup"
                                    aria-label="Partner system"
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                                      gap: '10px',
                                    }}
                                  >
                                    {$for(v, v.srcCons, 'c', (v) => (
                                      <>
                                        <button
                                          type="button"
                                          role="radio"
                                          aria-checked={v.c?.on}
                                          onClick={v.c?.go}
                                          style={$css(
                                            `display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;border:1px solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''};box-shadow:${v.c?.ring ?? ''};color:var(--foreground);font:inherit;text-align:left;cursor:pointer`,
                                          )}
                                        >
                                          <span
                                            aria-hidden="true"
                                            style={{
                                              flex: 'none',
                                              width: '36px',
                                              height: '36px',
                                              borderRadius: '12px',
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'center',
                                              background: 'color-mix(in oklab, var(--primary) 10%, transparent)',
                                              color: 'var(--primary)',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name={v.c?.icon} />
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
                                            <span
                                              style={$css(`font-size:14px;font-weight:600;color:${v.c?.tfg ?? ''}`)}
                                            >
                                              {$t(v.c?.name)}
                                            </span>
                                            <span
                                              data-no-desc-tip=""
                                              style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                            >
                                              {$t(v.c?.cat)}
                                            </span>
                                          </span>
                                        </button>
                                      </>
                                    ))}
                                  </div>
                                </div>
                                <div
                                  data-oc-cred=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {'Source info'}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {'Name the connection and enter the App ID and secret of the system.'}
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                      padding: '14px 16px',
                                      borderRadius: '16px',
                                      background: 'color-mix(in oklab, var(--primary) 6%, var(--card))',
                                      border: '1px solid color-mix(in oklab, var(--primary) 22%, var(--border))',
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          flex: 'none',
                                          width: '40px',
                                          height: '40px',
                                          borderRadius: '13px',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                          color: 'var(--primary)',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name={v.srcC?.icon} />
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
                                        <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.srcC?.name)}</span>
                                        <span
                                          data-no-desc-tip=""
                                          style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                        >
                                          {$t(v.srcC?.meta)}
                                        </span>
                                      </span>
                                    </div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                      {$for(v, v.srcC?.caps, 't', (v) => (
                                        <>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 9px',
                                              borderRadius: '999px',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              fontSize: '11px',
                                              fontWeight: '500',
                                              background: 'var(--background)',
                                              color: 'var(--primary)',
                                              border:
                                                '1px solid color-mix(in oklab, var(--primary) 25%, var(--border))',
                                            }}
                                          >
                                            {$t(v.t?.l)}
                                          </span>
                                        </>
                                      ))}
                                    </div>
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                      {'Connection name'}
                                      <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="text"
                                      value={$val(v.cnm)}
                                      onChange={v.setCnm}
                                      placeholder={v.cnmPh}
                                      aria-label="Connection name"
                                      aria-invalid={v.srcE?.name?.inv}
                                      style={$css(
                                        `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.srcE?.name?.bd ?? ''};font:inherit;font-size:14px`,
                                      )}
                                    />
                                    {v.srcE?.name?.has ? (
                                      <>
                                        <span
                                          role="alert"
                                          style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}
                                        >
                                          {$t(v.srcE?.name?.text)}
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                      {'App ID'}
                                      <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="text"
                                      value={$val(v.capp)}
                                      onChange={v.setCapp}
                                      placeholder={v.cappPh}
                                      aria-label="App ID"
                                      aria-invalid={v.srcE?.app?.inv}
                                      style={$css(
                                        `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.srcE?.app?.bd ?? ''};font:inherit;font-size:14px;font-family:var(--font-mono)`,
                                      )}
                                    />
                                    {v.srcE?.app?.has ? (
                                      <>
                                        <span
                                          role="alert"
                                          style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}
                                        >
                                          {$t(v.srcE?.app?.text)}
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                      {'App secret'}
                                      <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="password"
                                      value={$val(v.csec)}
                                      onChange={v.setCsec}
                                      placeholder={v.csecPh}
                                      aria-label="App secret"
                                      aria-invalid={v.srcE?.sec?.inv}
                                      style={$css(
                                        `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.srcE?.sec?.bd ?? ''};font:inherit;font-size:14px`,
                                      )}
                                    />
                                    {v.srcE?.sec?.has ? (
                                      <>
                                        <span
                                          role="alert"
                                          style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}
                                        >
                                          {$t(v.srcE?.sec?.text)}
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                  {v.srcT?.fail ? (
                                    <>
                                      <div
                                        role="alert"
                                        style={{
                                          display: 'flex',
                                          alignItems: 'flex-start',
                                          gap: '10px',
                                          padding: '10px 14px',
                                          borderRadius: '14px',
                                          background: 'var(--status-danger-bg)',
                                          color: 'var(--status-danger-fg)',
                                          fontSize: '13px',
                                          lineHeight: '19px',
                                        }}
                                      >
                                        <span style={{ flex: 'none', display: 'flex', paddingTop: '2px' }}>
                                          <Ext $c={DS.Icon} name="x" />
                                        </span>
                                        <span>{$t(v.srcT?.failT)}</span>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.srcT?.ok ? (
                                    <>
                                      <div
                                        role="status"
                                        style={{
                                          display: 'flex',
                                          alignItems: 'flex-start',
                                          gap: '10px',
                                          padding: '10px 14px',
                                          borderRadius: '14px',
                                          background: 'var(--status-success-bg)',
                                          color: 'var(--status-success-fg)',
                                          fontSize: '13px',
                                          lineHeight: '19px',
                                        }}
                                      >
                                        <span style={{ flex: 'none', display: 'flex', paddingTop: '2px' }}>
                                          <Ext $c={DS.Icon} name="circle-check" />
                                        </span>
                                        <span>{$t(v.srcT?.okT)}</span>
                                      </div>
                                    </>
                                  ) : null}
                                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    <button
                                      type="button"
                                      data-slot="button"
                                      data-variant={v.srcT?.v}
                                      data-size="sm"
                                      onClick={v.srcT?.go}
                                      disabled={v.srcT?.dis}
                                      style={{ borderRadius: '999px', padding: '0 16px', gap: '6px' }}
                                    >
                                      <Ext $c={DS.Icon} name="refresh-cw" />
                                      {$t(v.srcT?.btn)}
                                    </button>
                                  </div>
                                </div>
                              </>
                            ) : null}
                            {v.srcRaw ? (
                              <>
                                <div
                                  data-oc-raw=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {$t(v.rawD?.title)}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.rawD?.sub)}
                                    </span>
                                  </div>
                                  <div
                                    data-slot="table-container"
                                    data-no-toolbar=""
                                    style={{
                                      overflowX: 'auto',
                                      border: '1px solid var(--border)',
                                      borderRadius: '16px',
                                      background: 'var(--background)',
                                    }}
                                  >
                                    <table
                                      data-slot="table"
                                      style={{
                                        width: '100%',
                                        minWidth: '900px',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '12px',
                                      }}
                                    >
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          {$for(v, v.rawD?.cols, 'c', (v) => (
                                            <>
                                              <th
                                                data-slot="table-head"
                                                style={{
                                                  paddingInline: '12px',
                                                  textAlign: 'left',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {$t(v.c?.k)}
                                              </th>
                                            </>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {$for(v, v.rawD?.rows, 'r', (v) => (
                                          <>
                                            <tr data-slot="table-row">
                                              {$for(v, v.r?.cells, 'c', (v) => (
                                                <>
                                                  <td
                                                    data-slot="table-cell"
                                                    style={{ paddingInline: '12px', whiteSpace: 'nowrap' }}
                                                  >
                                                    {$t(v.c?.v)}
                                                  </td>
                                                </>
                                              ))}
                                            </tr>
                                          </>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Sample record'}</span>
                                    <pre
                                      style={{
                                        margin: '0',
                                        padding: '12px 14px',
                                        borderRadius: '14px',
                                        background: 'var(--muted)',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '12px',
                                        lineHeight: '18px',
                                        whiteSpace: 'pre-wrap',
                                        overflowWrap: 'anywhere',
                                      }}
                                    >
                                      {$t(v.rawD?.json)}
                                    </pre>
                                  </div>
                                </div>
                              </>
                            ) : null}
                            {v.srcMap ? (
                              <>
                                <div
                                  data-oc-map=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {'Field mapping'}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {
                                        'Choose which field in the partner data fills each LoyalCore field. Fields are matched automatically; check and change them if needed.'
                                      }
                                    </span>
                                  </div>
                                  <div
                                    data-slot="table-container"
                                    data-no-toolbar=""
                                    style={{
                                      overflowX: 'auto',
                                      border: '1px solid var(--border)',
                                      borderRadius: '16px',
                                      background: 'var(--background)',
                                    }}
                                  >
                                    <table data-slot="table" style={{ width: '100%', minWidth: '620px' }}>
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', width: '190px', textAlign: 'left' }}
                                          >
                                            {'LoyalCore field'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', width: '220px', textAlign: 'left' }}
                                          >
                                            {'Partner field'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', textAlign: 'left' }}
                                          >
                                            {'Sample value'}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {$for(v, v.mapD?.rows, 'm', (v) => (
                                          <>
                                            <tr data-slot="table-row">
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                              >
                                                <span style={{ fontWeight: '500' }}>{$t(v.m?.l)}</span>
                                                {v.m?.req ? (
                                                  <>
                                                    <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                                  </>
                                                ) : null}
                                              </td>
                                              <td data-slot="table-cell" style={{ paddingInline: '12px' }}>
                                                <span style={{ position: 'relative', display: 'flex' }}>
                                                  <select
                                                    data-slot="native-select"
                                                    aria-label={v.m?.l}
                                                    value={$val(v.m?.v)}
                                                    onChange={v.m?.set}
                                                    style={$css(
                                                      `width:100%;height:36px;border-radius:999px;padding:0 34px 0 14px;box-sizing:border-box;background:var(--background);color:var(--foreground);border:1px solid ${v.m?.bd ?? ''};font-family:var(--font-mono);font-size:13px;appearance:none;-webkit-appearance:none;cursor:pointer`,
                                                    )}
                                                  >
                                                    <option value="">{'Not mapped'}</option>
                                                    {$for(v, v.mapD?.opts, 'o', (v) => (
                                                      <>
                                                        <option value={$val(v.o?.v)}>{$t(v.o?.v)}</option>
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
                                                {v.m?.errHas ? (
                                                  <>
                                                    <span
                                                      role="alert"
                                                      style={{
                                                        display: 'block',
                                                        marginTop: '4px',
                                                        fontSize: '12px',
                                                        color: 'var(--destructive)',
                                                        paddingLeft: '4px',
                                                      }}
                                                    >
                                                      <>
                                                        {'Map a field for '}
                                                        {$t(v.m?.l)}
                                                        {'.'}
                                                      </>
                                                    </span>
                                                  </>
                                                ) : null}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={$css(
                                                  `padding-inline:12px;white-space:normal;font-size:13px;color:${v.m?.sFg ?? ''}`,
                                                )}
                                              >
                                                {$t(v.m?.sample)}
                                              </td>
                                            </tr>
                                          </>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                  <span
                                    data-no-desc-tip=""
                                    style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                  >
                                    {$t(v.mapD?.note)}
                                  </span>
                                </div>
                              </>
                            ) : null}
                            {v.srcOff ? (
                              <>
                                <div
                                  data-oc-sel=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {$t(v.oSel?.title)}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.oSel?.sub)}
                                    </span>
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                      {'Offers to add'}
                                      <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                    </span>
                                    <div
                                      role="radiogroup"
                                      aria-label="Offers to add"
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                                        gap: '10px',
                                      }}
                                    >
                                      {$for(v, v.oSel?.modes, 'c', (v) => (
                                        <>
                                          <button
                                            type="button"
                                            role="radio"
                                            aria-checked={v.c?.on}
                                            onClick={v.c?.go}
                                            style={$css(
                                              `display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:14px;cursor:pointer;text-align:left;font:inherit;color:var(--foreground);border:1px solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''}`,
                                            )}
                                          >
                                            <span
                                              aria-hidden="true"
                                              style={$css(
                                                `flex:none;margin-top:1px;width:18px;height:18px;box-sizing:border-box;border-radius:999px;border:1.5px solid ${v.c?.ring ?? ''};display:flex;align-items:center;justify-content:center`,
                                              )}
                                            >
                                              <span
                                                style={$css(
                                                  `width:8px;height:8px;border-radius:999px;background:${v.c?.dot ?? ''}`,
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
                                              <span style={{ fontSize: '14px', lineHeight: '20px', fontWeight: '600' }}>
                                                {$t(v.c?.l)}
                                              </span>
                                              <span
                                                data-no-desc-tip=""
                                                style={{
                                                  fontSize: '12px',
                                                  lineHeight: '17px',
                                                  color: 'var(--muted-foreground)',
                                                }}
                                              >
                                                {$t(v.c?.d)}
                                              </span>
                                            </span>
                                          </button>
                                        </>
                                      ))}
                                    </div>
                                  </div>
                                  {v.oSel?.isSel ? (
                                    <>
                                      <div
                                        data-variant="default"
                                        data-slot="tabs-list"
                                        role="tablist"
                                        data-ub-boxed=""
                                        aria-label="Selection method"
                                        style={{ display: 'inline-flex' }}
                                      >
                                        {$for(v, v.oSel?.hows, 'c', (v) => (
                                          <>
                                            <button
                                              data-state={v.c?.st}
                                              data-slot="tabs-trigger"
                                              type="button"
                                              role="tab"
                                              aria-selected={v.c?.sel}
                                              onClick={v.c?.go}
                                              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                                            >
                                              <Ext $c={DS.Icon} name={v.c?.ic} />
                                              {$t(v.c?.l)}
                                            </button>
                                          </>
                                        ))}
                                      </div>
                                    </>
                                  ) : null}
                                  {v.oSel?.isFil ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '14px',
                                          padding: '14px',
                                          borderRadius: '14px',
                                          background: 'var(--muted)',
                                        }}
                                      >
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Category'}</span>
                                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            {$for(v, v.oSel?.fCats, 'c', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  aria-pressed={v.c?.on}
                                                  onClick={v.c?.go}
                                                  style={$css(
                                                    `height:32px;padding:0 14px;border-radius:999px;border:1px solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''};color:${v.c?.fg ?? ''};font:inherit;font-size:13px;font-weight:500;cursor:pointer`,
                                                  )}
                                                >
                                                  {$t(v.c?.l)}
                                                </button>
                                              </>
                                            ))}
                                          </div>
                                        </div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Benefit type'}</span>
                                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                            {$for(v, v.oSel?.fBts, 'c', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  aria-pressed={v.c?.on}
                                                  onClick={v.c?.go}
                                                  style={$css(
                                                    `height:32px;padding:0 14px;border-radius:999px;border:1px solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''};color:${v.c?.fg ?? ''};font:inherit;font-size:13px;font-weight:500;cursor:pointer`,
                                                  )}
                                                >
                                                  {$t(v.c?.l)}
                                                </button>
                                              </>
                                            ))}
                                          </div>
                                        </div>
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                            {$t(v.oSel?.fCount)}
                                          </span>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="ghost"
                                            onClick={v.oSel?.fReset}
                                            style={{
                                              height: '32px',
                                              borderRadius: '999px',
                                              padding: '0 12px',
                                              gap: '6px',
                                              fontSize: '13px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="rotate-ccw" />
                                            {'Clear filters'}
                                          </button>
                                        </div>
                                        <span
                                          data-no-desc-tip=""
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '17px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {
                                            'Offers that match every filter are added. Leave a filter empty to include all.'
                                          }
                                        </span>
                                      </div>
                                    </>
                                  ) : null}
                                  {v.oSel?.isAi ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '10px',
                                          padding: '14px',
                                          borderRadius: '14px',
                                          background: 'color-mix(in oklab, var(--primary) 6%, var(--background))',
                                          border: '1px solid color-mix(in oklab, var(--primary) 22%, var(--border))',
                                        }}
                                      >
                                        <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                          {'Describe the offers you want'}
                                        </span>
                                        <textarea
                                          data-slot="textarea"
                                          rows="2"
                                          value={$val(v.oSel?.aiP)}
                                          onChange={v.oSel?.setAiP}
                                          placeholder={v.oSel?.aiPh}
                                          style={{
                                            width: '100%',
                                            boxSizing: 'border-box',
                                            borderRadius: '14px',
                                            padding: '10px 14px',
                                            border: '1px solid var(--input, var(--border))',
                                            background: 'var(--background)',
                                            color: 'var(--foreground)',
                                            font: 'inherit',
                                            fontSize: '14px',
                                            resize: 'vertical',
                                          }}
                                        />
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            justifyContent: 'flex-end',
                                            gap: '8px',
                                          }}
                                        >
                                          {v.oSel?.aiDone ? (
                                            <>
                                              <button
                                                type="button"
                                                data-slot="button"
                                                data-variant="ghost"
                                                onClick={v.oSel?.aiClear}
                                                style={{
                                                  height: '36px',
                                                  borderRadius: '999px',
                                                  padding: '0 14px',
                                                  fontSize: '13px',
                                                }}
                                              >
                                                {'Clear'}
                                              </button>
                                            </>
                                          ) : null}
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="default"
                                            onClick={v.oSel?.aiRun}
                                            style={{
                                              height: '36px',
                                              borderRadius: '999px',
                                              padding: '0 16px',
                                              gap: '6px',
                                              fontSize: '13px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="sparkles" />
                                            {'Select with AI'}
                                          </button>
                                        </div>
                                        {v.oSel?.aiDone ? (
                                          <>
                                            <div
                                              role="note"
                                              style={{
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                gap: '10px',
                                                padding: '10px 14px',
                                                borderRadius: '14px',
                                                background: 'var(--status-info-bg)',
                                                color: 'var(--status-info-fg)',
                                                fontSize: '13px',
                                                lineHeight: '19px',
                                              }}
                                            >
                                              <span style={{ flex: 'none', display: 'flex', paddingTop: '2px' }}>
                                                <Ext $c={DS.Icon} name="sparkles" />
                                              </span>
                                              <span style={{ flex: '1', minWidth: '0' }}>{$t(v.oSel?.aiWhy)}</span>
                                            </div>
                                          </>
                                        ) : null}
                                      </div>
                                    </>
                                  ) : null}
                                  {v.oSel?.aiWait ? (
                                    <>
                                      <div
                                        style={{
                                          padding: '24px 16px',
                                          border: '1px dashed var(--border)',
                                          borderRadius: '16px',
                                          textAlign: 'center',
                                          fontSize: '13px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {'Describe the offers you want, then press Select with AI.'}
                                      </div>
                                    </>
                                  ) : null}
                                  {v.oSel?.showTbl ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '12px',
                                          padding: '16px',
                                          borderRadius: '16px',
                                          border: '1px solid var(--border)',
                                        }}
                                      >
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '8px',
                                          }}
                                        >
                                          <span style={{ fontSize: '15px', fontWeight: '600' }}>
                                            {$t(v.oSel?.tblT)}
                                          </span>
                                          <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                            {$t(v.oSel?.cnt)}
                                          </span>
                                        </div>
                                        {v.oSel?.hasBad ? (
                                          <>
                                            <div
                                              role="note"
                                              style={{
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                gap: '10px',
                                                padding: '10px 14px',
                                                borderRadius: '14px',
                                                background: 'var(--status-warning-bg)',
                                                color: 'var(--status-warning-fg)',
                                                fontSize: '13px',
                                                lineHeight: '19px',
                                              }}
                                            >
                                              <span style={{ flex: 'none', display: 'flex', paddingTop: '2px' }}>
                                                <Ext $c={DS.Icon} name="triangle-alert" />
                                              </span>
                                              <span style={{ flex: '1', minWidth: '0' }}>{$t(v.oSel?.badT)}</span>
                                            </div>
                                          </>
                                        ) : null}
                                        <div
                                          data-slot="table-container"
                                          data-no-toolbar=""
                                          data-tb-size="50"
                                          style={{
                                            overflowX: 'auto',
                                            border: '1px solid var(--border)',
                                            borderRadius: '16px',
                                            background: 'var(--background)',
                                          }}
                                        >
                                          <table data-slot="table" style={{ width: '100%', minWidth: '720px' }}>
                                            <thead data-slot="table-header">
                                              <tr data-slot="table-row">
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', width: '40px' }}
                                                >
                                                  {v.oSel?.cbHead ? (
                                                    <>
                                                      <button
                                                        type="button"
                                                        role="checkbox"
                                                        aria-checked={v.oSel?.hdOn}
                                                        aria-label="Select all offers"
                                                        onClick={v.oSel?.hdTog}
                                                        style={{
                                                          display: 'flex',
                                                          padding: '0',
                                                          border: 'none',
                                                          background: 'none',
                                                          cursor: 'pointer',
                                                        }}
                                                      >
                                                        <span
                                                          aria-hidden="true"
                                                          style={$css(
                                                            `width:16px;height:16px;box-sizing:border-box;border-radius:4px;border:1px solid ${v.oSel?.hdBd ?? ''};background:${v.oSel?.hdBg ?? ''};color:#fff;display:inline-flex;align-items:center;justify-content:center`,
                                                          )}
                                                        >
                                                          {v.oSel?.hdShow ? (
                                                            <>
                                                              <Ext $c={DS.Icon} name="check" />
                                                            </>
                                                          ) : null}
                                                        </span>
                                                      </button>
                                                    </>
                                                  ) : null}
                                                </th>
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', minWidth: '200px' }}
                                                >
                                                  {'Offer'}
                                                </th>
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', width: '150px' }}
                                                >
                                                  {'Merchant'}
                                                </th>
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', width: '120px' }}
                                                >
                                                  {'Category'}
                                                </th>
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', width: '110px' }}
                                                >
                                                  {'Benefit'}
                                                </th>
                                                <th
                                                  data-slot="table-head"
                                                  style={{ paddingInline: '12px', width: '130px' }}
                                                >
                                                  {'Check'}
                                                </th>
                                              </tr>
                                            </thead>
                                            <tbody data-slot="table-body">
                                              {$for(v, v.oSel?.rows, 'w', (v) => (
                                                <>
                                                  <tr
                                                    data-slot="table-row"
                                                    onClick={v.w?.tog}
                                                    style={$css(`cursor:${v.w?.cur ?? ''};opacity:${v.w?.op ?? ''}`)}
                                                  >
                                                    <td data-slot="table-cell" style={{ paddingInline: '12px' }}>
                                                      <button
                                                        type="button"
                                                        role="checkbox"
                                                        aria-checked={v.w?.on}
                                                        aria-label={v.w?.t}
                                                        disabled={v.w?.dis}
                                                        style={{
                                                          display: 'flex',
                                                          padding: '0',
                                                          border: 'none',
                                                          background: 'none',
                                                          cursor: 'inherit',
                                                        }}
                                                      >
                                                        <span
                                                          aria-hidden="true"
                                                          style={$css(
                                                            `width:16px;height:16px;box-sizing:border-box;border-radius:4px;border:1px solid ${v.w?.cbBd ?? ''};background:${v.w?.cbBg ?? ''};color:#fff;display:inline-flex;align-items:center;justify-content:center`,
                                                          )}
                                                        >
                                                          {v.w?.cbShow ? (
                                                            <>
                                                              <Ext $c={DS.Icon} name="check" />
                                                            </>
                                                          ) : null}
                                                        </span>
                                                      </button>
                                                    </td>
                                                    <td
                                                      data-slot="table-cell"
                                                      style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                                    >
                                                      <div
                                                        style={{
                                                          display: 'flex',
                                                          flexDirection: 'column',
                                                          gap: '2px',
                                                          minWidth: '0',
                                                        }}
                                                      >
                                                        <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>
                                                          {$t(v.w?.t)}
                                                        </span>
                                                        <span
                                                          style={{
                                                            fontFamily: 'var(--font-mono)',
                                                            fontSize: '12px',
                                                            color: 'var(--muted-foreground)',
                                                          }}
                                                        >
                                                          {$t(v.w?.id)}
                                                        </span>
                                                      </div>
                                                    </td>
                                                    <td
                                                      data-slot="table-cell"
                                                      style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                                    >
                                                      {$t(v.w?.m)}
                                                    </td>
                                                    <td
                                                      data-slot="table-cell"
                                                      style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                                    >
                                                      {$t(v.w?.cat)}
                                                    </td>
                                                    <td
                                                      data-slot="table-cell"
                                                      style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                                    >
                                                      {$t(v.w?.b)}
                                                    </td>
                                                    <td
                                                      data-slot="table-cell"
                                                      style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                                    >
                                                      {v.w?.ok ? (
                                                        <>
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
                                                              whiteSpace: 'nowrap',
                                                              background: 'var(--status-success-bg)',
                                                              color: 'var(--status-success-fg)',
                                                              border:
                                                                '1px solid var(--status-success-border, transparent)',
                                                            }}
                                                          >
                                                            <span
                                                              style={{
                                                                width: '6px',
                                                                height: '6px',
                                                                borderRadius: '999px',
                                                                background: 'var(--status-success-dot)',
                                                              }}
                                                            />
                                                            {'Ready'}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      {v.w?.notOk ? (
                                                        <>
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
                                                              whiteSpace: 'nowrap',
                                                              background: 'var(--status-warning-bg)',
                                                              color: 'var(--status-warning-fg)',
                                                              border:
                                                                '1px solid var(--status-warning-border, transparent)',
                                                            }}
                                                          >
                                                            <span
                                                              style={{
                                                                width: '6px',
                                                                height: '6px',
                                                                borderRadius: '999px',
                                                                background: 'var(--status-warning-dot)',
                                                              }}
                                                            />
                                                            {$t(v.w?.issue)}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                    </td>
                                                  </tr>
                                                </>
                                              ))}
                                            </tbody>
                                          </table>
                                        </div>
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ) : null}
                            {v.srcSync ? (
                              <>
                                <div
                                  data-oc-sync=""
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '16px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    data-no-desc-tip=""
                                    style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
                                  >
                                    <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                      {'Review and sync'}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                    >
                                      {'Check what will be synced to the Offer catalog.'}
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      padding: '4px 14px',
                                      borderRadius: '14px',
                                      background: 'var(--muted)',
                                    }}
                                  >
                                    {$for(v, v.syncD?.rows, 'r', (v) => (
                                      <>
                                        <div
                                          style={$css(
                                            `display:flex;justify-content:space-between;gap:16px;padding:8px 0;font-size:14px;border-bottom:${v.r?.bb ?? ''}`,
                                          )}
                                        >
                                          <span style={{ flex: 'none', color: 'var(--muted-foreground)' }}>
                                            {$t(v.r?.k)}
                                          </span>
                                          <span
                                            style={{
                                              minWidth: '0',
                                              textAlign: 'right',
                                              fontWeight: '500',
                                              overflowWrap: 'anywhere',
                                            }}
                                          >
                                            {$t(v.r?.v)}
                                          </span>
                                        </div>
                                      </>
                                    ))}
                                  </div>
                                  <div
                                    data-slot="table-container"
                                    data-no-toolbar=""
                                    style={{
                                      overflowX: 'auto',
                                      border: '1px solid var(--border)',
                                      borderRadius: '16px',
                                      background: 'var(--background)',
                                    }}
                                  >
                                    <table data-slot="table" style={{ width: '100%', minWidth: '560px' }}>
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', textAlign: 'left' }}
                                          >
                                            {'Offer'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', width: '170px', textAlign: 'left' }}
                                          >
                                            {'Merchant'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '12px', width: '130px', textAlign: 'left' }}
                                          >
                                            {'Benefit'}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {$for(v, v.syncD?.offers, 'o', (v) => (
                                          <>
                                            <tr data-slot="table-row">
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                              >
                                                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                                  <span style={{ fontWeight: '500' }}>{$t(v.o?.t)}</span>
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-mono)',
                                                      fontSize: '12px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.o?.id)}
                                                  </span>
                                                </span>
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                              >
                                                {$t(v.o?.m)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '12px', whiteSpace: 'normal' }}
                                              >
                                                {$t(v.o?.b)}
                                              </td>
                                            </tr>
                                          </>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                  <div
                                    role="note"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '10px',
                                      padding: '10px 14px',
                                      borderRadius: '14px',
                                      background: 'var(--status-info-bg)',
                                      color: 'var(--status-info-fg)',
                                      fontSize: '13px',
                                      lineHeight: '19px',
                                    }}
                                  >
                                    <span style={{ flex: 'none', display: 'flex', paddingTop: '2px' }}>
                                      <Ext $c={DS.Icon} name="info" />
                                    </span>
                                    <span>
                                      {
                                        'Synced offers are added to the Offer catalog as drafts. Open each one to set eligibility, content and redemption, then submit it for approval.'
                                      }
                                    </span>
                                  </div>
                                </div>
                              </>
                            ) : null}
                            {v.srcNeed?.has ? (
                              <>
                                <span
                                  role="alert"
                                  style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}
                                >
                                  {$t(v.srcNeed?.t)}
                                </span>
                              </>
                            ) : null}{' '}
                          </section>{' '}
                        </>
                      ) : null}{' '}
                      {$for(v, v.sections, 's', (v) => (
                        <>
                          <section
                            aria-label={v.s?.t}
                            data-oc-frame=""
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '18px',
                              padding: '20px 24px',
                              borderRadius: '20px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--border)',
                              boxShadow: 'var(--shadow-md)',
                            }}
                          >
                            {' '}
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <span
                                style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}
                              >
                                <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                                  {$t(v.s?.t)}
                                </span>
                                <span
                                  data-info-tip={v.s?.d}
                                  tabindex="0"
                                  role="img"
                                  aria-label={v.s?.d}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flex: 'none',
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '999px',
                                    color: 'var(--muted-foreground)',
                                    cursor: 'help',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="info" />
                                </span>
                              </span>
                            </div>{' '}
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                gap: '18px 16px',
                              }}
                            >
                              {' '}
                              {$for(v, v.s?.fields, 'f', (v) => (
                                <>
                                  <div
                                    style={$css(
                                      `grid-column:${v.f?.col ?? ''};align-self:${v.f?.aself ?? ''};min-width:0;display:flex;flex-direction:column;gap:8px`,
                                    )}
                                  >
                                    {' '}
                                    {v.f?.showLabel ? (
                                      <>
                                        <span
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            gap: '6px 8px',
                                            fontSize: '13px',
                                            lineHeight: '18px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          <span>
                                            {$t(v.f?.label)}
                                            {v.f?.req ? (
                                              <>
                                                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                                  {'*'}
                                                </span>
                                              </>
                                            ) : null}
                                          </span>
                                          {v.f?.hasTip ? (
                                            <>
                                              <span
                                                data-info-tip={v.f?.tip}
                                                tabindex="0"
                                                role="img"
                                                aria-label={v.f?.tip}
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  flex: 'none',
                                                  width: '18px',
                                                  height: '18px',
                                                  borderRadius: '999px',
                                                  color: 'var(--muted-foreground)',
                                                  cursor: 'help',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="info" />
                                              </span>
                                            </>
                                          ) : null}
                                          {v.f?.hasSrc ? (
                                            <>
                                              <span
                                                title={v.f?.srcTip}
                                                style={$css(
                                                  `height:20px;padding:0 7px;display:inline-flex;align-items:center;gap:4px;border-radius:999px;font-size:11px;font-weight:600;background:${v.f?.srcBg ?? ''};color:${v.f?.srcFg ?? ''}`,
                                                )}
                                              >
                                                <Ext $c={DS.Icon} name={v.f?.srcIcon} />
                                                {$t(v.f?.srcL)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isIn ? (
                                      <>
                                        <span style={{ position: 'relative', display: 'flex' }}>
                                          <input
                                            type={v.f?.itype}
                                            value={$val(v.f?.val)}
                                            onChange={v.f?.on}
                                            placeholder={v.f?.ph}
                                            aria-label={v.f?.label}
                                            aria-invalid={v.f?.inv}
                                            inputmode={v.f?.im}
                                            style={$css(
                                              `width:100%;height:40px;border-radius:999px;padding:0 ${v.f?.padR ?? ''} 0 16px;box-sizing:border-box;border:1px solid ${v.f?.bd ?? ''};background:var(--background);color:var(--foreground);font-size:14px;font-variant-numeric:tabular-nums`,
                                            )}
                                          />
                                          {v.f?.hasSuffix ? (
                                            <>
                                              <span
                                                aria-hidden="true"
                                                style={{
                                                  position: 'absolute',
                                                  right: '12px',
                                                  top: '50%',
                                                  transform: 'translateY(-50%)',
                                                  fontSize: '13px',
                                                  color: 'var(--muted-foreground)',
                                                  pointerEvents: 'none',
                                                }}
                                              >
                                                {$t(v.f?.suffix)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isSel ? (
                                      <>
                                        <span style={{ position: 'relative', display: 'flex' }}>
                                          <select
                                            data-slot="native-select"
                                            value={$val(v.f?.val)}
                                            onChange={v.f?.on}
                                            aria-label={v.f?.label}
                                            aria-invalid={v.f?.inv}
                                            style={$css(
                                              `width:100%;height:40px;border-radius:999px;padding:0 36px 0 16px;box-sizing:border-box;appearance:none;-webkit-appearance:none;border:1px solid ${v.f?.bd ?? ''};background-color:var(--background);color:var(--foreground);font-size:14px;cursor:pointer`,
                                            )}
                                          >
                                            {$for(v, v.f?.opts, 'o', (v) => (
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
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isRadios ? (
                                      <>
                                        <div
                                          role="radiogroup"
                                          aria-label={v.f?.label}
                                          style={$css(
                                            `display:grid;grid-template-columns:repeat(${v.f?.cols ?? ''},minmax(0,1fr));gap:12px 16px`,
                                          )}
                                        >
                                          {$for(v, v.f?.opts, 'o', (v) => (
                                            <>
                                              <button
                                                type="button"
                                                role="radio"
                                                aria-checked={v.o?.on}
                                                onClick={v.o?.go}
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  alignItems: 'flex-start',
                                                  gap: '10px',
                                                  padding: '4px 0',
                                                  border: 'none',
                                                  background: 'transparent',
                                                  textAlign: 'left',
                                                  font: 'inherit',
                                                  color: 'var(--foreground)',
                                                  cursor: 'pointer',
                                                }}
                                              >
                                                <span
                                                  aria-hidden="true"
                                                  style={$css(
                                                    `width:18px;height:18px;flex:none;margin-top:1px;border-radius:999px;box-sizing:border-box;border:1.5px solid ${v.o?.rbd ?? ''};display:flex;align-items:center;justify-content:center`,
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
                                                  <span
                                                    style={{ fontSize: '14px', lineHeight: '20px', fontWeight: '500' }}
                                                  >
                                                    {$t(v.o?.t)}
                                                  </span>
                                                  {v.o?.hasD ? (
                                                    <>
                                                      <span
                                                        style={{
                                                          fontSize: '12px',
                                                          lineHeight: '17px',
                                                          color: 'var(--muted-foreground)',
                                                        }}
                                                      >
                                                        {$t(v.o?.d)}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </span>
                                              </button>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}
                                    {v.f?.isCards ? (
                                      <>
                                        <div
                                          role="radiogroup"
                                          aria-label={v.f?.label}
                                          style={$css(
                                            `display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,${v.f?.min ?? ''}),1fr));gap:10px`,
                                          )}
                                        >
                                          {$for(v, v.f?.opts, 'o', (v) => (
                                            <>
                                              <button
                                                type="button"
                                                role="radio"
                                                aria-checked={v.o?.on}
                                                onClick={v.o?.go}
                                                style={$css(
                                                  `position:relative;min-width:0;display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:16px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};box-shadow:${v.o?.ring ?? ''};text-align:left;font:inherit;color:var(--foreground);cursor:pointer`,
                                                )}
                                                className={$cx(undefined, P0)}
                                              >
                                                {v.o?.hasIcon ? (
                                                  <>
                                                    <span
                                                      aria-hidden="true"
                                                      style={$css(
                                                        `width:30px;height:30px;flex:none;border-radius:10px;display:flex;align-items:center;justify-content:center;background:${v.o?.ibg ?? ''};color:${v.o?.ifg ?? ''}`,
                                                      )}
                                                    >
                                                      <Ext $c={DS.Icon} name={v.o?.icon} />
                                                    </span>
                                                  </>
                                                ) : null}
                                                <span
                                                  style={{
                                                    flex: '1',
                                                    minWidth: '0',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '2px',
                                                  }}
                                                >
                                                  <span
                                                    style={$css(
                                                      `font-size:14px;line-height:20px;font-weight:600;color:${v.o?.tfg ?? ''}`,
                                                    )}
                                                  >
                                                    {$t(v.o?.t)}
                                                  </span>
                                                  {v.o?.hasD ? (
                                                    <>
                                                      <span
                                                        style={{
                                                          fontSize: '12px',
                                                          lineHeight: '17px',
                                                          color: 'var(--muted-foreground)',
                                                        }}
                                                      >
                                                        {$t(v.o?.d)}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </span>
                                                {v.o?.sel ? (
                                                  <>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        width: '18px',
                                                        height: '18px',
                                                        flex: 'none',
                                                        borderRadius: '999px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        background: 'var(--primary)',
                                                        color: 'var(--primary-foreground)',
                                                      }}
                                                    >
                                                      <Ext $c={DS.Icon} name="check" />
                                                    </span>
                                                  </>
                                                ) : null}
                                              </button>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isChecks ? (
                                      <>
                                        <div style={{ position: 'relative' }}>
                                          <div
                                            role="combobox"
                                            aria-expanded={v.f?.exp}
                                            aria-label={v.f?.label}
                                            tabindex="0"
                                            onClick={v.f?.toggleOpen}
                                            style={$css(
                                              `min-height:40px;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:5px 36px 5px 6px;border-radius:20px;border:1px solid ${v.f?.mbd ?? ''};background:var(--background);cursor:pointer`,
                                            )}
                                          >
                                            {v.f?.none ? (
                                              <>
                                                <span
                                                  style={{
                                                    paddingLeft: '6px',
                                                    fontSize: '14px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {$t(v.f?.mph)}
                                                </span>
                                              </>
                                            ) : null}
                                            {$for(v, v.f?.chips, 'c', (v) => (
                                              <>
                                                <span
                                                  style={{
                                                    height: '28px',
                                                    padding: '0 4px 0 10px',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '4px',
                                                    borderRadius: '8px',
                                                    background: 'var(--muted)',
                                                    color: 'var(--foreground)',
                                                    fontSize: '13px',
                                                    fontWeight: '500',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {$t(v.c?.t)}
                                                  <button
                                                    type="button"
                                                    onClick={v.c?.rm}
                                                    aria-label={v.c?.aria}
                                                    title={v.c?.aria}
                                                    style={{
                                                      width: '20px',
                                                      height: '20px',
                                                      padding: '0',
                                                      border: 'none',
                                                      background: 'none',
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      justifyContent: 'center',
                                                      borderRadius: '6px',
                                                      color: 'var(--muted-foreground)',
                                                      cursor: 'pointer',
                                                    }}
                                                    className={$cx(undefined, P1)}
                                                  >
                                                    <Ext $c={DS.Icon} name="x" />
                                                  </button>
                                                </span>
                                              </>
                                            ))}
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
                                          </div>
                                          {v.f?.open ? (
                                            <>
                                              <div
                                                aria-hidden="true"
                                                onClick={v.f?.closeOpen}
                                                style={{ position: 'fixed', inset: '0', zIndex: '20' }}
                                              />
                                              <div
                                                role="listbox"
                                                aria-multiselectable="true"
                                                aria-label={v.f?.label}
                                                style={{
                                                  position: 'absolute',
                                                  left: '0',
                                                  right: '0',
                                                  top: 'calc(100% + 4px)',
                                                  zIndex: '21',
                                                  maxHeight: '300px',
                                                  overflowY: 'auto',
                                                  padding: '6px',
                                                  borderRadius: '14px',
                                                  border: '1px solid var(--border)',
                                                  background: 'var(--popover, var(--card))',
                                                  boxShadow: 'var(--shadow-lg)',
                                                }}
                                              >
                                                {v.f?.hasAll ? (
                                                  <>
                                                    <button
                                                      type="button"
                                                      role="option"
                                                      aria-selected={v.f?.allOn}
                                                      onClick={v.f?.toggleAll}
                                                      style={{
                                                        width: '100%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '10px',
                                                        padding: '8px 10px',
                                                        border: 'none',
                                                        borderBottom: '1px solid var(--border)',
                                                        borderRadius: '10px 10px 0 0',
                                                        marginBottom: '4px',
                                                        background: 'transparent',
                                                        textAlign: 'left',
                                                        font: 'inherit',
                                                        fontWeight: '600',
                                                        color: 'var(--foreground)',
                                                        cursor: 'pointer',
                                                      }}
                                                      className={$cx(undefined, P2)}
                                                    >
                                                      <span
                                                        aria-hidden="true"
                                                        style={$css(
                                                          `width:18px;height:18px;flex:none;border-radius:6px;border:1.5px solid ${v.f?.allBd ?? ''};background:${v.f?.allBg ?? ''};color:var(--primary-foreground);display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1`,
                                                        )}
                                                      >
                                                        {$t(v.f?.allMark)}
                                                      </span>
                                                      <span style={{ flex: '1' }}>{'Select all'}</span>
                                                      <span
                                                        style={{
                                                          fontWeight: '400',
                                                          fontSize: '12px',
                                                          color: 'var(--muted-foreground)',
                                                        }}
                                                      >
                                                        {$t(v.f?.allCount)}
                                                      </span>
                                                    </button>
                                                  </>
                                                ) : null}
                                                {$for(v, v.f?.opts, 'o', (v) => (
                                                  <>
                                                    <button
                                                      type="button"
                                                      role="option"
                                                      aria-selected={v.o?.on}
                                                      onClick={v.o?.go}
                                                      style={{
                                                        width: '100%',
                                                        display: 'flex',
                                                        alignItems: 'flex-start',
                                                        gap: '10px',
                                                        padding: '8px 10px',
                                                        border: 'none',
                                                        borderRadius: '10px',
                                                        background: 'transparent',
                                                        textAlign: 'left',
                                                        font: 'inherit',
                                                        color: 'var(--foreground)',
                                                        cursor: 'pointer',
                                                      }}
                                                      className={$cx(undefined, P2)}
                                                    >
                                                      <span
                                                        aria-hidden="true"
                                                        style={$css(
                                                          `width:18px;height:18px;flex:none;margin-top:1px;border-radius:6px;border:1.5px solid ${v.o?.cbd ?? ''};background:${v.o?.cbg ?? ''};color:var(--primary-foreground);display:flex;align-items:center;justify-content:center`,
                                                        )}
                                                      >
                                                        {v.o?.sel ? (
                                                          <>
                                                            <Ext $c={DS.Icon} name="check" />
                                                          </>
                                                        ) : null}
                                                      </span>
                                                      {v.o?.hasIcon ? (
                                                        <>
                                                          <span
                                                            aria-hidden="true"
                                                            style={{
                                                              display: 'flex',
                                                              color: 'var(--muted-foreground)',
                                                              marginTop: '1px',
                                                            }}
                                                          >
                                                            <Ext $c={DS.Icon} name={v.o?.icon} />
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      <span
                                                        style={{
                                                          flex: '1',
                                                          minWidth: '0',
                                                          display: 'flex',
                                                          flexDirection: 'column',
                                                          gap: '1px',
                                                        }}
                                                      >
                                                        <span
                                                          style={{
                                                            fontSize: '14px',
                                                            lineHeight: '20px',
                                                            fontWeight: '500',
                                                          }}
                                                        >
                                                          {$t(v.o?.t)}
                                                        </span>
                                                        {v.o?.hasD ? (
                                                          <>
                                                            <span
                                                              style={{
                                                                fontSize: '12px',
                                                                lineHeight: '17px',
                                                                color: 'var(--muted-foreground)',
                                                              }}
                                                            >
                                                              {$t(v.o?.d)}
                                                            </span>
                                                          </>
                                                        ) : null}
                                                      </span>
                                                    </button>
                                                  </>
                                                ))}
                                              </div>
                                            </>
                                          ) : null}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isPills ? (
                                      <>
                                        <div
                                          role="radiogroup"
                                          aria-label={v.f?.label}
                                          style={{
                                            alignSelf: 'flex-start',
                                            display: 'inline-flex',
                                            flexWrap: 'wrap',
                                            gap: '4px',
                                            padding: '4px',
                                            borderRadius: '999px',
                                            background: 'var(--muted)',
                                          }}
                                        >
                                          {$for(v, v.f?.opts, 'o', (v) => (
                                            <>
                                              <button
                                                type="button"
                                                role="radio"
                                                aria-checked={v.o?.on}
                                                onClick={v.o?.go}
                                                style={$css(
                                                  `height:32px;padding:0 14px;border:none;border-radius:999px;background:${v.o?.pbg ?? ''};box-shadow:${v.o?.psh ?? ''};color:${v.o?.pfg ?? ''};font:inherit;font-size:13px;font-weight:600;cursor:pointer`,
                                                )}
                                              >
                                                {$t(v.o?.t)}
                                              </button>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isSw ? (
                                      <>
                                        <div
                                          style={$css(
                                            `display:flex;align-items:center;gap:12px;padding:${v.f?.swPad ?? ''};min-height:40px;box-sizing:border-box;border-radius:16px;border:1px solid var(--border);background:var(--card)`,
                                          )}
                                        >
                                          <span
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
                                                flexWrap: 'wrap',
                                                alignItems: 'center',
                                                gap: '6px 8px',
                                                fontSize: '14px',
                                                lineHeight: '20px',
                                                fontWeight: '600',
                                              }}
                                            >
                                              {$t(v.f?.label)}
                                              <span
                                                data-info-tip={v.f?.swD}
                                                tabindex="0"
                                                role="img"
                                                aria-label={v.f?.swD}
                                                style={{
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  justifyContent: 'center',
                                                  flex: 'none',
                                                  width: '18px',
                                                  height: '18px',
                                                  borderRadius: '999px',
                                                  color: 'var(--muted-foreground)',
                                                  cursor: 'help',
                                                }}
                                              >
                                                <Ext $c={DS.Icon} name="info" />
                                              </span>
                                              {v.f?.hasSrc ? (
                                                <>
                                                  <span
                                                    title={v.f?.srcTip}
                                                    style={$css(
                                                      `height:20px;padding:0 7px;display:inline-flex;align-items:center;gap:4px;border-radius:999px;font-size:11px;font-weight:600;background:${v.f?.srcBg ?? ''};color:${v.f?.srcFg ?? ''}`,
                                                    )}
                                                  >
                                                    <Ext $c={DS.Icon} name={v.f?.srcIcon} />
                                                    {$t(v.f?.srcL)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </span>
                                          </span>
                                          <button
                                            type="button"
                                            role="switch"
                                            data-slot="switch"
                                            data-size="default"
                                            data-state={v.f?.swState}
                                            aria-checked={v.f?.swOn}
                                            aria-label={v.f?.label}
                                            onClick={v.f?.toggle}
                                            style={{ cursor: 'pointer', padding: '0' }}
                                          >
                                            <span data-slot="switch-thumb" />
                                          </button>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isSegs ? (
                                      <>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                          <span style={{ position: 'relative', display: 'flex', maxWidth: '360px' }}>
                                            <span
                                              aria-hidden="true"
                                              style={{
                                                position: 'absolute',
                                                left: '12px',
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
                                              value={$val(v.f?.q)}
                                              onChange={v.f?.setQ}
                                              placeholder="Search segments"
                                              aria-label="Search segments"
                                              style={{
                                                width: '100%',
                                                height: '36px',
                                                borderRadius: '999px',
                                                padding: '0 14px 0 36px',
                                                boxSizing: 'border-box',
                                                border: '1px solid var(--input, var(--border))',
                                                background: 'var(--background)',
                                                color: 'var(--foreground)',
                                                fontSize: '13px',
                                              }}
                                            />
                                          </span>
                                          <div
                                            role="radiogroup"
                                            aria-label="Segment"
                                            style={{
                                              display: 'grid',
                                              gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,230px),1fr))',
                                              gap: '10px',
                                            }}
                                          >
                                            {$for(v, v.f?.opts, 'o', (v) => (
                                              <>
                                                <button
                                                  type="button"
                                                  role="radio"
                                                  aria-checked={v.o?.on}
                                                  onClick={v.o?.go}
                                                  style={$css(
                                                    `min-width:0;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};box-shadow:${v.o?.ring ?? ''};text-align:left;font:inherit;color:var(--foreground);cursor:pointer`,
                                                  )}
                                                  className={$cx(undefined, P0)}
                                                >
                                                  <span
                                                    aria-hidden="true"
                                                    style={$css(
                                                      `width:30px;height:30px;flex:none;border-radius:10px;display:flex;align-items:center;justify-content:center;background:${v.o?.ibg ?? ''};color:${v.o?.ifg ?? ''}`,
                                                    )}
                                                  >
                                                    <Ext $c={DS.Icon} name="users" />
                                                  </span>
                                                  <span
                                                    style={{
                                                      flex: '1',
                                                      minWidth: '0',
                                                      display: 'flex',
                                                      flexDirection: 'column',
                                                      gap: '1px',
                                                    }}
                                                  >
                                                    <span
                                                      style={{
                                                        fontSize: '13px',
                                                        lineHeight: '18px',
                                                        fontWeight: '600',
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                      }}
                                                    >
                                                      {$t(v.o?.t)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontSize: '12px',
                                                        lineHeight: '16px',
                                                        color: 'var(--muted-foreground)',
                                                        fontVariantNumeric: 'tabular-nums',
                                                      }}
                                                    >
                                                      {$t(v.o?.d)}
                                                    </span>
                                                  </span>
                                                  {v.o?.sel ? (
                                                    <>
                                                      <span
                                                        aria-hidden="true"
                                                        style={{ display: 'flex', color: 'var(--primary)' }}
                                                      >
                                                        <Ext $c={DS.Icon} name="circle-check" />
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </button>
                                              </>
                                            ))}
                                          </div>
                                          {v.f?.noOpts ? (
                                            <>
                                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                                {'No segment matches this search.'}
                                              </span>
                                            </>
                                          ) : null}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isRules ? (
                                      <>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                          {$for(v, v.f?.rows, 'r', (v) => (
                                            <>
                                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                {v.r?.and ? (
                                                  <>
                                                    <span
                                                      style={{
                                                        alignSelf: 'flex-start',
                                                        height: '22px',
                                                        padding: '0 8px',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        borderRadius: '999px',
                                                        fontSize: '11px',
                                                        fontWeight: '700',
                                                        letterSpacing: '.04em',
                                                        background: 'var(--muted)',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      {'AND'}
                                                    </span>
                                                  </>
                                                ) : null}
                                                <div
                                                  style={{
                                                    display: 'grid',
                                                    gridTemplateColumns:
                                                      'minmax(0,1.3fr) minmax(0,.8fr) minmax(0,1.3fr) 40px',
                                                    gap: '8px',
                                                    alignItems: 'center',
                                                  }}
                                                >
                                                  <span style={{ position: 'relative', display: 'flex' }}>
                                                    <select
                                                      data-slot="native-select"
                                                      value={$val(v.r?.f)}
                                                      onChange={v.r?.setF}
                                                      aria-label="Rule field"
                                                      style={$css(
                                                        `width:100%;height:40px;border-radius:999px;padding:0 32px 0 16px;box-sizing:border-box;appearance:none;-webkit-appearance:none;border:1px solid ${v.r?.bd ?? ''};background-color:var(--background);color:var(--foreground);font-size:14px;cursor:pointer`,
                                                      )}
                                                    >
                                                      {$for(v, v.r?.fOpts, 'o', (v) => (
                                                        <>
                                                          <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                                        </>
                                                      ))}
                                                    </select>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        position: 'absolute',
                                                        right: '10px',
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
                                                  <span style={{ position: 'relative', display: 'flex' }}>
                                                    <select
                                                      data-slot="native-select"
                                                      value={$val(v.r?.op)}
                                                      onChange={v.r?.setOp}
                                                      aria-label="Rule operator"
                                                      style={{
                                                        width: '100%',
                                                        height: '40px',
                                                        borderRadius: '999px',
                                                        padding: '0 32px 0 16px',
                                                        boxSizing: 'border-box',
                                                        appearance: 'none',
                                                        WebkitAppearance: 'none',
                                                        border: '1px solid var(--border)',
                                                        backgroundColor: 'var(--background)',
                                                        color: 'var(--foreground)',
                                                        fontSize: '14px',
                                                        cursor: 'pointer',
                                                      }}
                                                    >
                                                      {$for(v, v.r?.opOpts, 'o', (v) => (
                                                        <>
                                                          <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                                        </>
                                                      ))}
                                                    </select>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        position: 'absolute',
                                                        right: '10px',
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
                                                  <input
                                                    type="text"
                                                    value={$val(v.r?.v)}
                                                    onChange={v.r?.setV}
                                                    placeholder={v.r?.ph}
                                                    aria-label="Rule value"
                                                    style={$css(
                                                      `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;border:1px solid ${v.r?.vbd ?? ''};background:var(--background);color:var(--foreground);font-size:14px`,
                                                    )}
                                                  />
                                                  <button
                                                    type="button"
                                                    data-slot="button"
                                                    data-variant="ghost"
                                                    data-size="icon"
                                                    onClick={v.r?.del}
                                                    aria-label="Remove rule"
                                                    title="Remove rule"
                                                    style={{ width: '40px', height: '40px', borderRadius: '12px' }}
                                                  >
                                                    <Ext $c={DS.Icon} name="trash-2" />
                                                  </button>
                                                </div>
                                              </div>
                                            </>
                                          ))}
                                          {v.f?.noRows ? (
                                            <>
                                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                                {$t(v.f?.emptyT)}
                                              </span>
                                            </>
                                          ) : null}
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="outline"
                                            data-size="sm"
                                            onClick={v.f?.add}
                                            style={{
                                              alignSelf: 'flex-start',
                                              borderRadius: '999px',
                                              padding: '0 12px',
                                              gap: '6px',
                                            }}
                                          >
                                            <Ext $c={DS.Icon} name="plus" />
                                            {'Add rule'}
                                          </button>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isTiers ? (
                                      <>
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))',
                                            gap: '10px',
                                          }}
                                        >
                                          {$for(v, v.f?.rows, 'r', (v) => (
                                            <>
                                              <label
                                                style={{
                                                  minWidth: '0',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '6px',
                                                  padding: '12px',
                                                  borderRadius: '16px',
                                                  border: '1px solid var(--border)',
                                                  background: 'var(--card)',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    fontSize: '13px',
                                                    fontWeight: '600',
                                                  }}
                                                >
                                                  <span
                                                    aria-hidden="true"
                                                    style={$css(
                                                      `width:8px;height:8px;border-radius:999px;background:${v.r?.c ?? ''}`,
                                                    )}
                                                  />
                                                  {$t(v.r?.t)}
                                                </span>
                                                <span style={{ position: 'relative', display: 'flex' }}>
                                                  <input
                                                    type="text"
                                                    inputmode="numeric"
                                                    value={$val(v.r?.v)}
                                                    onChange={v.r?.on}
                                                    placeholder="0"
                                                    aria-label={v.r?.aria}
                                                    style={{
                                                      width: '100%',
                                                      height: '36px',
                                                      borderRadius: '999px',
                                                      padding: '0 44px 0 10px',
                                                      boxSizing: 'border-box',
                                                      border: '1px solid var(--border)',
                                                      background: 'var(--background)',
                                                      color: 'var(--foreground)',
                                                      fontSize: '14px',
                                                      fontVariantNumeric: 'tabular-nums',
                                                    }}
                                                  />
                                                  <span
                                                    aria-hidden="true"
                                                    style={{
                                                      position: 'absolute',
                                                      right: '10px',
                                                      top: '50%',
                                                      transform: 'translateY(-50%)',
                                                      fontSize: '12px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.r?.unit)}
                                                  </span>
                                                </span>
                                              </label>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isAlloc ? (
                                      <>
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '10px',
                                            padding: '14px 16px',
                                            borderRadius: '16px',
                                            border: '1px solid var(--border)',
                                            background: 'var(--card)',
                                          }}
                                        >
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexWrap: 'wrap',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                              fontSize: '13px',
                                            }}
                                          >
                                            <span style={{ color: 'var(--muted-foreground)' }}>{$t(v.f?.a?.l)}</span>
                                            <span style={{ fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>
                                              {$t(v.f?.a?.left)}
                                            </span>
                                          </div>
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
                                                `display:block;height:100%;width:${v.f?.a?.w ?? ''};border-radius:999px;background:${v.f?.a?.c ?? ''}`,
                                              )}
                                            />
                                          </span>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexWrap: 'wrap',
                                              justifyContent: 'space-between',
                                              gap: '8px',
                                              fontSize: '12px',
                                              color: 'var(--muted-foreground)',
                                              fontVariantNumeric: 'tabular-nums',
                                            }}
                                          >
                                            <span>
                                              <>
                                                {'This campaign: '}
                                                {$t(v.f?.a?.cap)}
                                              </>
                                            </span>
                                            <span>{$t(v.f?.a?.rest)}</span>
                                          </div>
                                          {v.f?.a?.over ? (
                                            <>
                                              <span
                                                role="alert"
                                                style={{
                                                  fontSize: '12px',
                                                  fontWeight: '600',
                                                  color: 'var(--status-danger-fg)',
                                                }}
                                              >
                                                {$t(v.f?.a?.overT)}
                                              </span>
                                            </>
                                          ) : null}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isAB ? (
                                      <>
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                            borderRadius: '16px',
                                            border: '1px solid var(--border)',
                                            background: 'var(--card)',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          <span
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                              padding: '12px 14px',
                                              borderRight: '1px solid var(--border)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontSize: '11px',
                                                fontWeight: '600',
                                                letterSpacing: '.06em',
                                                textTransform: 'uppercase',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              <>
                                                {'Treatment · '}
                                                {$t(v.f?.ab?.tp)}
                                              </>
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '20px',
                                                lineHeight: '26px',
                                                fontWeight: '600',
                                                fontVariantNumeric: 'tabular-nums',
                                              }}
                                            >
                                              {$t(v.f?.ab?.t)}
                                            </span>
                                          </span>
                                          <span
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                              padding: '12px 14px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                fontSize: '11px',
                                                fontWeight: '600',
                                                letterSpacing: '.06em',
                                                textTransform: 'uppercase',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              <>
                                                {'Control · '}
                                                {$t(v.f?.ab?.cp)}
                                              </>
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '20px',
                                                lineHeight: '26px',
                                                fontWeight: '600',
                                                fontVariantNumeric: 'tabular-nums',
                                              }}
                                            >
                                              {$t(v.f?.ab?.c)}
                                            </span>
                                          </span>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isTa ? (
                                      <>
                                        <textarea
                                          value={$val(v.f?.val)}
                                          onChange={v.f?.on}
                                          placeholder={v.f?.ph}
                                          aria-label={v.f?.label}
                                          aria-invalid={v.f?.inv}
                                          rows={v.f?.rows}
                                          style={$css(
                                            `width:100%;box-sizing:border-box;padding:10px 12px;border-radius:16px;border:1px solid ${v.f?.bd ?? ''};background:var(--background);color:var(--foreground);font-size:14px;line-height:21px;resize:vertical`,
                                          )}
                                        />
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isRo ? (
                                      <>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          <span
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              height: '40px',
                                              display: 'flex',
                                              alignItems: 'center',
                                              padding: '0 16px',
                                              borderRadius: '999px',
                                              border: '1px solid var(--border)',
                                              background: 'var(--muted)',
                                              color: 'var(--muted-foreground)',
                                              fontSize: '14px',
                                              overflow: 'hidden',
                                              whiteSpace: 'nowrap',
                                              textOverflow: 'ellipsis',
                                            }}
                                          >
                                            {$t(v.f?.val)}
                                          </span>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="outline"
                                            data-size="icon"
                                            onClick={v.f?.copy}
                                            aria-label="Copy"
                                            title="Copy"
                                            style={{ width: '40px', height: '40px', borderRadius: '12px' }}
                                          >
                                            <Ext $c={DS.Icon} name="copy" />
                                          </button>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isUp ? (
                                      <>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                          <label
                                            onDragOver={v.f?.dragOver}
                                            onDragLeave={v.f?.dragLeave}
                                            onDrop={v.f?.drop}
                                            style={$css(
                                              `position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px;border-radius:16px;border:1.5px dashed ${v.f?.dzBd ?? ''};background:${v.f?.dzBg ?? ''};font:inherit;color:var(--foreground);cursor:pointer;text-align:center`,
                                            )}
                                            className={$cx(undefined, P0)}
                                          >
                                            <input
                                              type="file"
                                              accept="image/png,image/jpeg,video/mp4"
                                              multiple={true}
                                              onChange={v.f?.pick}
                                              aria-label="Upload banner images"
                                              style={{
                                                position: 'absolute',
                                                width: '1px',
                                                height: '1px',
                                                opacity: '0',
                                                overflow: 'hidden',
                                              }}
                                            />
                                            <span
                                              aria-hidden="true"
                                              style={{ display: 'flex', color: 'var(--primary)' }}
                                            >
                                              <Ext $c={DS.Icon} name="upload" />
                                            </span>
                                            <span style={{ fontSize: '14px', fontWeight: '600' }}>
                                              {'Click or drag images here'}
                                            </span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {'1200 × 800 px (3:2) · PNG, JPG or MP4 · up to 10 MB'}
                                            </span>
                                            {v.f?.hasUpErr ? (
                                              <>
                                                <span
                                                  role="alert"
                                                  style={{ fontSize: '12px', color: 'var(--destructive)' }}
                                                >
                                                  {$t(v.f?.upErr)}
                                                </span>
                                              </>
                                            ) : null}
                                          </label>
                                          {$for(v, v.f?.files, 'u', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '10px',
                                                  padding: '8px 10px',
                                                  borderRadius: '12px',
                                                  border: '1px solid var(--border)',
                                                  background: 'var(--card)',
                                                }}
                                              >
                                                {v.u?.isImg ? (
                                                  <>
                                                    <img
                                                      src={v.u?.url}
                                                      alt=""
                                                      style={{
                                                        width: '60px',
                                                        height: '40px',
                                                        flex: 'none',
                                                        objectFit: 'cover',
                                                        borderRadius: '8px',
                                                        border: '1px solid var(--border)',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                                {v.u?.noImg ? (
                                                  <>
                                                    <span
                                                      aria-hidden="true"
                                                      style={{
                                                        width: '60px',
                                                        height: '40px',
                                                        flex: 'none',
                                                        borderRadius: '8px',
                                                        background: 'var(--muted)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      <Ext $c={DS.Icon} name={v.u?.ic} />
                                                    </span>
                                                  </>
                                                ) : null}
                                                <span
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
                                                      fontSize: '13px',
                                                      fontWeight: '500',
                                                      overflow: 'hidden',
                                                      textOverflow: 'ellipsis',
                                                      whiteSpace: 'nowrap',
                                                    }}
                                                  >
                                                    {$t(v.u?.t)}
                                                  </span>
                                                  {v.u?.first ? (
                                                    <>
                                                      <span
                                                        style={{
                                                          fontSize: '11px',
                                                          color: 'var(--primary)',
                                                          fontWeight: '600',
                                                        }}
                                                      >
                                                        {'Cover · shown first'}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </span>
                                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                                  {$t(v.u?.s)}
                                                </span>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="ghost"
                                                  data-size="icon"
                                                  onClick={v.u?.del}
                                                  aria-label="Remove image"
                                                  title="Remove image"
                                                  style={{ width: '32px', height: '32px', borderRadius: '999px' }}
                                                >
                                                  <Ext $c={DS.Icon} name="trash-2" />
                                                </button>
                                              </div>
                                            </>
                                          ))}
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.isNote ? (
                                      <>
                                        <div
                                          style={$css(
                                            `display:flex;align-items:flex-start;gap:8px;padding:10px 12px;border-radius:12px;background:var(--status-${v.f?.tone ?? ''}-bg);color:var(--status-${v.f?.tone ?? ''}-fg);border:1px solid var(--status-${v.f?.tone ?? ''}-border);font-size:13px;line-height:19px`,
                                          )}
                                        >
                                          <span aria-hidden="true" style={{ display: 'flex', marginTop: '1px' }}>
                                            <Ext $c={DS.Icon} name="info" />
                                          </span>
                                          <span>{$t(v.f?.note)}</span>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.f?.hasErr ? (
                                      <>
                                        <span
                                          role="alert"
                                          style={{
                                            fontSize: '12px',
                                            lineHeight: '17px',
                                            color: 'var(--status-danger-fg)',
                                          }}
                                        >
                                          {$t(v.f?.err)}
                                        </span>
                                      </>
                                    ) : null}{' '}
                                  </div>
                                </>
                              ))}{' '}
                            </div>{' '}
                          </section>
                        </>
                      ))}{' '}
                      {v.isReview ? (
                        <>
                          {' '}
                          <section
                            aria-label="Review"
                            style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}
                          >
                            {' '}
                            <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                              {'Review before you submit'}
                            </span>{' '}
                            <span style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}>
                              {
                                'Submitting sends the campaign to a second admin. Nothing reaches customers until it is approved and the start date arrives.'
                              }
                            </span>{' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
                              {$for(v, v.review, 'g', (v) => (
                                <>
                                  <div
                                    style={{
                                      border: '1px solid var(--border)',
                                      borderRadius: '16px',
                                      overflow: 'hidden',
                                      background: 'var(--card)',
                                    }}
                                  >
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '8px 10px 8px 16px',
                                        background: 'var(--muted)',
                                        borderBottom: '1px solid var(--border)',
                                      }}
                                    >
                                      <span
                                        style={{ flex: '1', fontSize: '14px', lineHeight: '20px', fontWeight: '600' }}
                                      >
                                        {$t(v.g?.t)}
                                      </span>
                                      {v.g?.bad ? (
                                        <>
                                          <span
                                            style={{
                                              height: '22px',
                                              padding: '0 8px',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '6px',
                                              borderRadius: '999px',
                                              fontSize: '11px',
                                              fontWeight: '600',
                                              background: 'var(--status-danger-bg)',
                                              color: 'var(--status-danger-fg)',
                                              border: '1px solid var(--status-danger-border)',
                                            }}
                                          >
                                            <span
                                              style={{
                                                width: '6px',
                                                height: '6px',
                                                borderRadius: '999px',
                                                background: 'var(--status-danger-dot)',
                                              }}
                                            />
                                            {$t(v.g?.badT)}
                                          </span>
                                        </>
                                      ) : null}
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="ghost"
                                        data-size="sm"
                                        onClick={v.g?.go}
                                        style={{ borderRadius: '999px', padding: '0 10px', gap: '6px' }}
                                      >
                                        <Ext $c={DS.Icon} name="pencil" />
                                        {'Edit'}
                                      </button>
                                    </div>
                                    <div
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                        marginBottom: '-1px',
                                      }}
                                    >
                                      {$for(v, v.g?.rows, 'r', (v) => (
                                        <>
                                          <div
                                            style={$css(
                                              `min-width:0;display:grid;grid-template-columns:minmax(96px,38%) minmax(0,1fr);gap:12px;padding:10px 16px;border-bottom:1px solid var(--border);border-right:${v.r?.br ?? ''}`,
                                            )}
                                          >
                                            <span
                                              style={{
                                                fontSize: '13px',
                                                lineHeight: '19px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.r?.k)}
                                            </span>
                                            <span
                                              style={$css(
                                                `font-size:13px;line-height:19px;font-weight:500;color:${v.r?.fg ?? ''};overflow-wrap:anywhere`,
                                              )}
                                            >
                                              {$t(v.r?.v)}
                                            </span>
                                          </div>
                                        </>
                                      ))}
                                    </div>
                                  </div>
                                </>
                              ))}
                            </div>{' '}
                          </section>{' '}
                        </>
                      ) : null}{' '}
                    </div>{' '}
                    {v.pvOn ? (
                      <>
                        <aside
                          aria-label="Preview"
                          style={{
                            flex: '1 1 360px',
                            minWidth: '300px',
                            maxWidth: '460px',
                            position: 'sticky',
                            top: '16px',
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
                          <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>
                            <>
                              {'Updates as you type · '}
                              {$t(v.pv?.langL)}
                            </>
                          </span>{' '}
                          {v.pv?.isPhone ? (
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
                                  {v.pv?.isZma ? (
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
                                          <span style={{ width: '1px', height: '12px', background: 'var(--border)' }} />
                                          {' ✕'}
                                        </span>
                                      </div>
                                    </>
                                  ) : null}{' '}
                                  {v.pv?.isMob ? (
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
                                      data-pv-banner=""
                                      style={$css(
                                        `position:relative;flex:none;width:100%;aspect-ratio:3 / 2;border-radius:0;overflow:hidden;background:${v.pv?.bg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--muted-foreground);border:1px solid var(--border);box-sizing:border-box`,
                                      )}
                                    >
                                      {v.pv?.hasImg ? (
                                        <>
                                          <img
                                            src={v.pv?.bannerImg}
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
                                      <span aria-hidden="true" style={$css(`display:${v.pv?.icoD ?? ''};opacity:.9`)}>
                                        <Ext $c={DS.Icon} name={v.pv?.catIcon} />
                                      </span>
                                      {v.pv?.hasBenefit ? (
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
                                            {$t(v.pv?.benefit)}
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
                                        {$t(v.pv?.bannerName)}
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
                                        {$t(v.pv?.merchant)}
                                      </span>
                                      <span
                                        style={$css(
                                          `font-size:17px;line-height:1.3;font-weight:700;color:${v.pv?.tFg ?? ''};overflow-wrap:anywhere`,
                                        )}
                                      >
                                        {$t(v.pv?.title)}
                                      </span>
                                      <span style={$css(`font-size:12px;line-height:17px;color:${v.pv?.sFg ?? ''}`)}>
                                        {$t(v.pv?.short)}
                                      </span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', padding: '0 14px' }}>
                                      {$for(v, v.pv?.info, 'r', (v) => (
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
                                              <span style={{ fontSize: '11px', fontWeight: '600' }}>{$t(v.r?.k)}</span>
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
                                          {$t(v.pv?.terms)}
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
                                        `height:34px;display:flex;align-items:center;justify-content:center;border-radius:${v.pv?.ctaR ?? ''};background:var(--primary);color:var(--primary-foreground);font-size:12px;font-weight:600`,
                                      )}
                                    >
                                      {$t(v.pv?.cta)}
                                    </span>
                                  </div>{' '}
                                </div>
                              </div>
                            </>
                          ) : null}{' '}
                          {v.pv?.isDesk ? (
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
                                    {$t(v.pv?.url)}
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
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px' }}>
                                  <span
                                    style={{
                                      fontSize: '11px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                      textTransform: 'uppercase',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    {$t(v.pv?.merchant)}
                                  </span>
                                  <span
                                    style={$css(
                                      `font-size:14px;line-height:1.3;font-weight:700;color:${v.pv?.tFg ?? ''};overflow-wrap:anywhere`,
                                    )}
                                  >
                                    {$t(v.pv?.title)}
                                  </span>
                                  <span style={$css(`font-size:12px;line-height:17px;color:${v.pv?.sFg ?? ''}`)}>
                                    {$t(v.pv?.short)}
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
                                        data-pv-banner=""
                                        style={$css(
                                          `position:relative;flex:none;width:100%;aspect-ratio:3 / 2;border-radius:8px;overflow:hidden;background:${v.pv?.bg ?? ''};display:flex;align-items:center;justify-content:center;color:var(--muted-foreground);border:1px solid var(--border);box-sizing:border-box`,
                                        )}
                                      >
                                        {v.pv?.hasImg ? (
                                          <>
                                            <img
                                              src={v.pv?.bannerImg}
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
                                        <span aria-hidden="true" style={$css(`display:${v.pv?.icoD ?? ''};opacity:.9`)}>
                                          <Ext $c={DS.Icon} name={v.pv?.catIcon} />
                                        </span>
                                        {v.pv?.hasBenefit ? (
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
                                              {$t(v.pv?.benefit)}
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
                                          {$t(v.pv?.bannerName)}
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
                                          {$t(v.pv?.terms)}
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
                                      {$for(v, v.pv?.info, 'r', (v) => (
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
                                              <span style={{ fontSize: '11px', fontWeight: '600' }}>{$t(v.r?.k)}</span>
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
                                            `height:34px;display:flex;align-items:center;justify-content:center;border-radius:${v.pv?.ctaR ?? ''};background:var(--primary);color:var(--primary-foreground);font-size:12px;font-weight:600`,
                                          )}
                                        >
                                          {$t(v.pv?.cta)}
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
                                    {$t(v.pv?.merchant)}
                                  </span>
                                </div>{' '}
                              </div>
                            </>
                          ) : null}{' '}
                        </aside>
                      </>
                    ) : null}{' '}
                  </div>
                </>
              ) : null}
            </div>{' '}
            <div
              data-ub-dw-foot=""
              style={{
                flex: 'none',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 28px',
                boxShadow: '0 -10px 24px -14px rgba(15,23,42,.22)',
                position: 'relative',
                zIndex: '2',
              }}
            >
              {' '}
              {v.isStart ? (
                <>
                  <span style={{ flex: '1' }} />
                  <button
                    type="button"
                    data-slot="button"
                    data-variant="secondary"
                    onClick={v.close}
                    style={{ borderRadius: '999px', height: '40px', padding: '0 18px', gap: '8px' }}
                  >
                    {'Cancel'}
                    <Ext $c={DS.Icon} name="x" />
                  </button>
                  <button
                    type="button"
                    data-slot="button"
                    data-variant="default"
                    onClick={v.startGo}
                    style={{ borderRadius: '999px', height: '40px', padding: '0 20px', gap: '8px' }}
                  >
                    {$t(v.startLabel)}
                    <Ext $c={DS.Icon} name="arrow-right" />
                  </button>
                </>
              ) : null}{' '}
              {v.isGen ? (
                <>
                  <span style={{ flex: '1' }} />
                  <button
                    type="button"
                    data-slot="button"
                    data-variant="default"
                    disabled={true}
                    style={{ borderRadius: '999px', height: '40px', padding: '0 20px' }}
                  >
                    {'Checking…'}
                  </button>
                </>
              ) : null}{' '}
              {v.isBuild ? (
                <>
                  {v.canDraft ? (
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
                        <Ext $c={DS.Icon} name="circle-check" />
                        {'Saved automatically'}
                      </span>
                    </>
                  ) : null}
                  <span style={{ flex: '1', minWidth: '8px' }} />
                  {v.footHint?.has ? (
                    <>
                      <span role="status" style={$css(`font-size:13px;color:${v.footHint?.fg ?? ''}`)}>
                        {$t(v.footHint?.t)}
                      </span>
                    </>
                  ) : null}
                  {v.hasBack ? (
                    <>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="secondary"
                        onClick={v.back}
                        style={{ borderRadius: '999px', height: '40px', padding: '0 18px', gap: '8px' }}
                      >
                        <Ext $c={DS.Icon} name="arrow-left" />
                        {'Back'}
                      </button>
                    </>
                  ) : null}
                  <button
                    type="button"
                    data-slot="button"
                    data-variant="default"
                    onClick={v.next}
                    style={{ borderRadius: '999px', height: '40px', padding: '0 20px', gap: '8px' }}
                  >
                    {$t(v.nextLabel)}
                    <Ext $c={DS.Icon} name={v.nextIcon} />
                  </button>
                </>
              ) : null}{' '}
            </div>
          </aside>,
          <Fragment key={2}>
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
