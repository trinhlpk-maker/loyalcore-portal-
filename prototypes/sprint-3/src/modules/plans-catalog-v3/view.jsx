// Generated from plans-catalog-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $for, $g, $helmet, $t, $val, Ext } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';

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

export default function PlansCatalogV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext $c={$g(v.shellName)} view="admin" active="plans" tabs={v.tabs} dark={v.dark} onToggleDark={v.toggleDark}>
        {[
          <div
            key={0}
            data-screen-label={'Plans & Catalog · LoyalCore Admin'}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {' '}
            <section
              aria-label={'Plans & Catalog'}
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
                  <h1
                    data-tip-title=""
                    style={{
                      margin: '0',
                      fontSize: '44px',
                      lineHeight: '52px',
                      fontWeight: '600',
                      letterSpacing: '-0.035em',
                      color: '#fff',
                    }}
                  >
                    {'Plans & Catalog'}
                  </h1>{' '}
                  <p
                    data-as-tip=""
                    style={{ margin: '0', fontSize: '17px', lineHeight: '26px', color: 'rgba(255,255,255,.9)' }}
                  >
                    {
                      'Pick a plan, switch capabilities on or off and the system prices the plan for you. Add a markup to set the list price tenants pay.'
                    }
                  </p>{' '}
                </div>{' '}
              </div>{' '}
            </section>{' '}
            <div
              role="radiogroup"
              aria-label="Plans"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                gap: '12px',
              }}
            >
              {' '}
              {$for(v, v.plans, 'p', (v) => (
                <>
                  {' '}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={v.p?.on}
                    onClick={v.p?.go}
                    data-ds="Card"
                    data-ds-new="Thẻ gói · chọn để set giá"
                    style={$css(
                      `display:flex;flex-direction:column;gap:14px;padding:20px;border-radius:24px;text-align:left;font:inherit;color:var(--foreground);cursor:pointer;background:${v.p?.bg ?? ''};-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);border:${v.p?.bd ?? ''};box-shadow:var(--glass-shadow)`,
                    )}
                  >
                    {' '}
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          flex: '1',
                          fontSize: '12px',
                          lineHeight: '16px',
                          letterSpacing: '.08em',
                          textTransform: 'uppercase',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        {$t(v.p?.code)}
                      </span>
                      {v.p?.dirty ? (
                        <>
                          <span
                            style={{
                              height: '20px',
                              padding: '0 8px',
                              borderRadius: '999px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              fontSize: '11px',
                              fontWeight: '600',
                              background: 'var(--status-warning-bg)',
                              color: 'var(--status-warning-fg)',
                            }}
                          >
                            {'Unsaved'}
                          </span>
                        </>
                      ) : null}
                      <span
                        aria-hidden="true"
                        style={$css(
                          `width:18px;height:18px;border-radius:999px;box-sizing:border-box;border:2px solid ${v.p?.rb ?? ''};display:flex;align-items:center;justify-content:center`,
                        )}
                      >
                        <span style={$css(`width:8px;height:8px;border-radius:999px;background:${v.p?.dot ?? ''}`)} />
                      </span>
                    </span>{' '}
                    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '18px', lineHeight: '26px', fontWeight: '600' }}>{$t(v.p?.name)}</span>
                      <span style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}>
                        {$t(v.p?.tag)}
                      </span>
                    </span>{' '}
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                      <span
                        style={{
                          fontSize: '26px',
                          lineHeight: '32px',
                          fontWeight: '700',
                          letterSpacing: '-0.02em',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {$t(v.p?.price)}
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.p?.per)}</span>
                    </span>{' '}
                    <dl
                      style={{
                        margin: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        paddingTop: '12px',
                        borderTop: '1px solid var(--border)',
                        fontSize: '13px',
                      }}
                    >
                      {' '}
                      {$for(v, v.p?.stats, 's', (v) => (
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                            <dt style={{ color: 'var(--muted-foreground)' }}>{$t(v.s?.k)}</dt>
                            <dd style={{ margin: '0', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>
                              {$t(v.s?.v)}
                            </dd>
                          </div>
                        </>
                      ))}{' '}
                    </dl>{' '}
                  </button>{' '}
                </>
              ))}{' '}
            </div>{' '}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '20px' }}>
              {' '}
              <section
                aria-label="Capabilities"
                style={{
                  flex: '1 1 640px',
                  minWidth: '0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  padding: '20px 24px',
                  borderRadius: '24px',
                  background: 'var(--glass-bg)',
                  WebkitBackdropFilter: 'var(--glass-blur)',
                  backdropFilter: 'var(--glass-blur)',
                  border: '1px solid var(--glass-border)',
                  boxShadow: 'var(--glass-shadow)',
                }}
              >
                {' '}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 12px' }}>
                  {' '}
                  <span
                    style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: '1 1 240px', minWidth: '0' }}
                  >
                    <span data-tip-title="" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                      {'Capabilities'}
                    </span>
                    <span data-as-tip="" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                      {
                        'Each capability has a monthly unit price. Switching it on adds that price to the plan; switching it off removes it.'
                      }
                    </span>
                  </span>{' '}
                  {v.pView ? (
                    <>
                      <button
                        type="button"
                        onClick={v.editP}
                        data-slot="button"
                        data-variant="outline"
                        data-size="sm"
                        style={{ borderRadius: '999px', padding: '0 14px', gap: '6px' }}
                      >
                        <Ext $c={DS.Icon} name="pencil" />
                        {'Edit unit prices'}
                      </button>
                    </>
                  ) : null}{' '}
                </div>{' '}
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
                  <span
                    style={{
                      order: '2',
                      marginLeft: 'auto',
                      fontSize: '13px',
                      color: 'var(--muted-foreground)',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {$t(v.capCount)}
                  </span>{' '}
                  <span
                    style={{ order: '1', position: 'relative', display: 'flex', flex: '1 1 320px', minWidth: '200px' }}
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
                      aria-label="Search capabilities"
                      placeholder="Search capabilities"
                      value={$val(v.q)}
                      onChange={v.setQ}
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
                  </span>{' '}
                </div>{' '}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
                    gap: '12px',
                  }}
                >
                  {' '}
                  {$for(v, v.mods, 'm', (v) => (
                    <>
                      {' '}
                      <div
                        data-ds-new="Module · nhóm capability có bật tắt"
                        style={$css(
                          `display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:20px;border:1px solid ${v.m?.bd ?? ''};background:${v.m?.bg ?? ''}`,
                        )}
                      >
                        {' '}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          {' '}
                          <span
                            style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}
                          >
                            <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                              {$t(v.m?.name)}
                            </span>
                            <span
                              style={{
                                fontSize: '12px',
                                lineHeight: '16px',
                                color: 'var(--muted-foreground)',
                                fontVariantNumeric: 'tabular-nums',
                              }}
                            >
                              {$t(v.m?.sub)}
                            </span>
                          </span>{' '}
                          <button
                            type="button"
                            onClick={v.m?.toggleAll}
                            data-slot="button"
                            data-variant="ghost"
                            data-size="sm"
                            style={{ height: '28px', borderRadius: '999px', padding: '0 10px', fontSize: '12px' }}
                          >
                            {$t(v.m?.allLbl)}
                          </button>{' '}
                        </div>{' '}
                        <ul
                          style={{
                            margin: '0',
                            padding: '0',
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2px',
                          }}
                        >
                          {' '}
                          {$for(v, v.m?.caps, 'c', (v) => (
                            <>
                              {' '}
                              <li
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '6px 4px',
                                  borderTop: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <span style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
                                  <span
                                    id={v.c?.id}
                                    style={$css(
                                      `font-size:13px;line-height:18px;font-weight:500;font-family:${v.c?.ff ?? ''};color:${v.c?.fg ?? ''};overflow-wrap:anywhere`,
                                    )}
                                  >
                                    {$t(v.c?.label)}
                                  </span>
                                </span>{' '}
                                {v.pView ? (
                                  <>
                                    <span
                                      style={$css(
                                        `font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;color:${v.c?.pfg ?? ''};white-space:nowrap`,
                                      )}
                                    >
                                      {$t(v.c?.price)}
                                    </span>
                                  </>
                                ) : null}
                                {v.pEdit ? (
                                  <>
                                    <span
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'flex-end',
                                        gap: '2px',
                                      }}
                                    >
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <span
                                          aria-hidden="true"
                                          style={{
                                            position: 'absolute',
                                            left: '10px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {'$'}
                                        </span>
                                        <input
                                          inputmode="decimal"
                                          aria-label={v.c?.pAria}
                                          value={$val(v.c?.pv)}
                                          onChange={v.c?.setP}
                                          maxlength="6"
                                          style={$css(
                                            `width:84px;height:30px;border-radius:999px;padding:0 10px 0 20px;box-sizing:border-box;border:1px solid ${v.c?.pBd ?? ''};background:var(--background);color:var(--foreground);font-size:13px;font-weight:600;text-align:right;font-variant-numeric:tabular-nums`,
                                          )}
                                        />
                                      </span>
                                      {v.c?.hasWas ? (
                                        <>
                                          <span
                                            style={{
                                              fontSize: '10px',
                                              lineHeight: '12px',
                                              color: 'var(--muted-foreground)',
                                              textDecoration: 'line-through',
                                            }}
                                          >
                                            {$t(v.c?.was)}
                                          </span>
                                        </>
                                      ) : null}
                                    </span>
                                  </>
                                ) : null}{' '}
                                <Ext
                                  $c={DS.Switch}
                                  checked={v.c?.on}
                                  onCheckedChange={v.c?.toggle}
                                  aria-labelledby={v.c?.id}
                                />{' '}
                              </li>{' '}
                            </>
                          ))}{' '}
                        </ul>{' '}
                      </div>{' '}
                    </>
                  ))}{' '}
                </div>{' '}
                {v.noMods ? (
                  <>
                    <span
                      style={{
                        padding: '24px',
                        textAlign: 'center',
                        fontSize: '14px',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      {'No capability matches your search.'}
                    </span>
                  </>
                ) : null}{' '}
                {v.pEdit ? (
                  <>
                    <div
                      role="status"
                      data-ds-new="Thanh sửa đơn giá capability · cuối section"
                      style={{
                        position: 'sticky',
                        bottom: '16px',
                        zIndex: '5',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '8px 12px',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'color-mix(in oklab, var(--primary) 6%, var(--background))',
                        border: '1px solid color-mix(in oklab, var(--primary) 30%, var(--border))',
                      }}
                    >
                      <span style={$css(`flex:1 1 260px;font-size:13px;line-height:18px;color:${v.pNoteFg ?? ''}`)}>
                        {$t(v.pNote)}
                      </span>
                      <button
                        type="button"
                        onClick={v.cancelP}
                        data-slot="button"
                        data-variant="outline"
                        data-size="sm"
                        style={{ height: '36px', borderRadius: '999px', padding: '0 14px' }}
                      >
                        {'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={v.saveP}
                        disabled={v.savePDis}
                        data-slot="button"
                        data-variant="default"
                        data-size="sm"
                        style={{ height: '36px', borderRadius: '999px', padding: '0 16px' }}
                      >
                        {'Save unit prices'}
                      </button>
                    </div>
                  </>
                ) : null}{' '}
              </section>{' '}
              <aside
                aria-label="Plan price"
                data-ds-new="Bảng tính giá gói"
                style={{
                  flex: '1 1 340px',
                  maxWidth: '420px',
                  minWidth: '300px',
                  position: 'sticky',
                  top: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  padding: '20px 24px',
                  borderRadius: '24px',
                  background: 'var(--glass-bg)',
                  WebkitBackdropFilter: 'var(--glass-blur)',
                  backdropFilter: 'var(--glass-blur)',
                  border: '1px solid var(--glass-border)',
                  boxShadow: 'var(--glass-shadow)',
                }}
              >
                {' '}
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span data-tip-title="" style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                    {'Advanced Pricing Tool'}
                  </span>
                  <span data-as-tip="" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                    {
                      'The system price is the sum of the capabilities switched on. Your markup is added on top to give the list price.'
                    }
                  </span>
                </span>{' '}
                <dl style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                  {' '}
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <dt style={{ color: 'var(--muted-foreground)' }}>
                      <>
                        {'System price · '}
                        {$t(v.capOn)}
                      </>
                    </dt>
                    <dd style={{ margin: '0', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>{$t(v.base)}</dd>
                  </div>{' '}
                  {v.hasDelta ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '13px' }}>
                        <dt style={{ color: 'var(--muted-foreground)' }}>{'Change vs saved'}</dt>
                        <dd
                          style={$css(
                            `margin:0;font-weight:600;font-variant-numeric:tabular-nums;color:${v.deltaFg ?? ''}`,
                          )}
                        >
                          {$t(v.delta)}
                        </dd>
                      </div>
                    </>
                  ) : null}{' '}
                </dl>{' '}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {' '}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span id="pc-mk-l" style={{ flex: '1', fontSize: '14px', fontWeight: '500' }}>
                      {'Markup'}
                    </span>{' '}
                    <div
                      data-variant="default"
                      data-slot="tabs-list"
                      role="tablist"
                      aria-label="Markup type"
                      style={{
                        display: 'inline-flex',
                        gap: '4px',
                        padding: '4px',
                        borderRadius: '999px',
                        background: 'var(--muted)',
                      }}
                    >
                      {$for(v, v.mkTabs, 't', (v) => (
                        <>
                          <button
                            data-state={v.t?.st}
                            data-slot="tabs-trigger"
                            type="button"
                            role="tab"
                            aria-selected={v.t?.sel}
                            onClick={v.t?.go}
                            style={$css(
                              `height:28px;padding:0 12px;border:none;border-radius:999px;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''};font-size:12px;font-weight:600;cursor:pointer`,
                            )}
                          >
                            {$t(v.t?.label)}
                          </button>
                        </>
                      ))}
                    </div>{' '}
                  </div>{' '}
                  <span style={{ position: 'relative', display: 'flex' }}>
                    <input
                      aria-labelledby="pc-mk-l"
                      inputmode="decimal"
                      value={$val(v.mkVal)}
                      onChange={v.setMk}
                      style={$css(
                        `width:100%;height:44px;border-radius:999px;padding:0 44px 0 16px;box-sizing:border-box;border:1px solid ${v.mkBd ?? ''};background:var(--background);color:var(--foreground);font-size:15px;font-variant-numeric:tabular-nums`,
                      )}
                    />
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        right: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        fontSize: '14px',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      {$t(v.mkUnit)}
                    </span>
                  </span>{' '}
                  <input
                    type="range"
                    aria-label="Markup slider"
                    min="0"
                    max={v.mkMax}
                    step={v.mkStep}
                    value={$val(v.mkVal)}
                    onInput={v.setMk}
                    onChange={v.setMk}
                    style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />{' '}
                  <span style={$css(`font-size:12px;color:${v.mkHintFg ?? ''}`)}>{$t(v.mkHint)}</span>{' '}
                </div>{' '}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    padding: '16px',
                    borderRadius: '18px',
                    background: 'color-mix(in oklab, var(--primary) 8%, var(--background))',
                    border: '1px solid color-mix(in oklab, var(--primary) 30%, var(--border))',
                  }}
                >
                  {' '}
                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.finalLbl)}</span>{' '}
                  <span style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span
                      style={{
                        fontSize: '32px',
                        lineHeight: '40px',
                        fontWeight: '700',
                        letterSpacing: '-0.02em',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {$t(v.final)}
                    </span>
                    <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>{'/mo'}</span>
                  </span>{' '}
                  <span
                    style={{ fontSize: '12px', color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}
                  >
                    {$t(v.breakdown)}
                  </span>{' '}
                </div>{' '}
                {v.hasTenants ? (
                  <>
                    <div
                      role="status"
                      style={{
                        display: 'flex',
                        gap: '8px',
                        padding: '10px 12px',
                        borderRadius: '14px',
                        background: 'var(--status-info-bg)',
                        color: 'var(--status-info-fg)',
                        fontSize: '13px',
                        lineHeight: '18px',
                      }}
                    >
                      <span aria-hidden="true" style={{ display: 'flex', flex: 'none', paddingTop: '1px' }}>
                        <Ext $c={DS.Icon} name="info" />
                      </span>
                      <span>{$t(v.tenantNote)}</span>
                    </div>
                  </>
                ) : null}{' '}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px' }}>
                  {' '}
                  <button
                    type="button"
                    onClick={v.reset}
                    disabled={v.notDirty}
                    data-slot="button"
                    data-variant="outline"
                    style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                  >
                    {'Discard'}
                  </button>{' '}
                  <button
                    type="button"
                    onClick={v.save}
                    disabled={v.saveDis}
                    data-slot="button"
                    data-variant="default"
                    style={{ height: '40px', borderRadius: '999px', padding: '0 20px' }}
                  >
                    {'Save price'}
                  </button>{' '}
                </div>{' '}
                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)', textAlign: 'right' }}>
                  {$t(v.savedAt)}
                </span>{' '}
              </aside>{' '}
            </div>{' '}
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 18px',
                    borderRadius: '999px',
                    background: '#111',
                    color: '#fff',
                    fontSize: '14px',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <Ext $c={DS.Icon} name="circle-check" />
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
