// Generated from customer-value-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import head2 from './head-2.css?raw';
import head3 from './head-3.css?raw';
import head4 from './head-4.css?raw';
import head5 from './head-5.css?raw';

const HEAD = [
  { tag: 'TITLE', i: 0, attrs: {}, text: 'Customer Value' },
  {
    tag: 'SCRIPT',
    i: 1,
    attrs: {},
    text: 'window.UbPassThrough = window.UbPassThrough || function (p) { return p.children || null; };',
  },
  { tag: 'STYLE', i: 2, attrs: {}, text: head2 },
  { tag: 'STYLE', i: 3, attrs: {}, text: head3 },
  { tag: 'STYLE', i: 4, attrs: { 'data-cv-tier': '' }, text: head4 },
  { tag: 'STYLE', i: 5, attrs: { 'data-ub-dw-kit': '' }, text: head5 },
];
const P0 = $pseudo('hover', 'color:var(--foreground)');
const P1 = $pseudo('hover', 'background:var(--accent, var(--muted))');
const P2 = $pseudo('hover', 'border-color:var(--primary)');
const P3 = $pseudo('hover', 'background:var(--muted)');
const P4 = $pseudo('hover', 'color:var(--foreground);background:var(--accent)');
const P5 = $pseudo('hover', 'color:var(--destructive);background:var(--accent)');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function CustomerValueV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      {v.pageOn ? (
        <>
          <Ext
            $c={$g(v.shellName)}
            view="admin"
            active="cvalue"
            tabs={v.shellTabs}
            dark={v.dark}
            onToggleDark={v.toggleDark}
          >
            {[
              <div
                key={0}
                data-screen-label={v.screenLabel}
                style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
              >
                {v.roMode ? (
                  <>
                    <style>{'[data-cv-mut]{display:none!important}'}</style>
                    <div
                      role="status"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'var(--status-info-bg)',
                        border: '1px solid var(--status-info-border, transparent)',
                        color: 'var(--status-info-fg)',
                        fontSize: '14px',
                      }}
                    >
                      <Ext $c={DS.Icon} name="eye" />
                      <span>
                        {'View only — value propositions, exchange rates and rules are managed by the Client Admin.'}
                      </span>
                    </div>
                  </>
                ) : null}{' '}
                {v.isDetail ? (
                  <>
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
                            onClick={v.goBack}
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
                            {'Customer Value'}
                          </button>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                          <span aria-hidden="true" style={{ display: 'flex' }}>
                            <Ext $c={DS.Icon} name="chevron-right" />
                          </span>
                          <button
                            type="button"
                            onClick={v.goBack}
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
                            {'Value propositions'}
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
                  </>
                ) : null}{' '}
                {v.notDetail ? (
                  <>
                    {' '}
                    <section
                      aria-label="Customer Value"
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
                          style={{
                            flex: '1 1 360px',
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                          }}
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
                            {'Customer Value'}
                          </h1>{' '}
                          <span style={{ fontSize: '17px', lineHeight: '26px', fontWeight: '500', color: '#fff' }}>
                            {'Techcombank · what value customers receive, how they get it, how they use it'}
                          </span>{' '}
                        </div>{' '}
                        <button
                          type="button"
                          data-cv-mut=""
                          onClick={v.createVp}
                          style={{
                            flex: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            height: '40px',
                            padding: '0 18px',
                            border: 'none',
                            borderRadius: '999px',
                            background: '#fff',
                            color: 'var(--primary)',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer',
                          }}
                        >
                          <Ext $c={DS.Icon} name="plus" />
                          {'Create value proposition'}
                        </button>{' '}
                      </div>{' '}
                    </section>{' '}
                  </>
                ) : null}{' '}
                {v.isDetail ? (
                  <>
                    {' '}
                    <section
                      aria-label="Value proposition"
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
                      />
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '0',
                          right: '0',
                          bottom: '0',
                          width: '360px',
                          maxWidth: '100%',
                          pointerEvents: 'none',
                          WebkitBackdropFilter: 'blur(26px)',
                          backdropFilter: 'blur(26px)',
                          WebkitMaskImage: 'linear-gradient(to left,#000 0%,#000 30%,transparent 100%)',
                          maskImage: 'linear-gradient(to left,#000 0%,#000 30%,transparent 100%)',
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
                        <div
                          style={{
                            flex: '1 1 420px',
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                          }}
                        >
                          <div style={{ display: 'flex' }}>
                            <button
                              type="button"
                              aria-label="Back to Value propositions"
                              onClick={v.goBack}
                              style={{
                                height: '32px',
                                padding: '0 14px',
                                borderRadius: '999px',
                                border: '1px solid rgba(255,255,255,.45)',
                                background: 'rgba(255,255,255,.12)',
                                color: '#fff',
                                font: 'inherit',
                                fontSize: '13px',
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
                          </div>{' '}
                          <h1
                            style={{
                              margin: '0',
                              fontSize: '36px',
                              lineHeight: '44px',
                              fontWeight: '600',
                              letterSpacing: '-0.03em',
                              color: '#fff',
                            }}
                          >
                            {$t(v.d?.name)}
                          </h1>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                height: '26px',
                                padding: '0 12px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                background: 'rgba(255,255,255,.16)',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,.35)',
                              }}
                            >
                              {$t(v.d?.type)}
                            </span>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                height: '26px',
                                padding: '0 12px',
                                borderRadius: '999px',
                                fontSize: '12px',
                                fontWeight: '500',
                                whiteSpace: 'nowrap',
                                background: 'rgba(255,255,255,.16)',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,.35)',
                              }}
                            >
                              <span
                                style={$css(
                                  `width:6px;height:6px;border-radius:999px;background:${v.d?.tone?.dot ?? ''}`,
                                )}
                              />
                              {$t(v.d?.st)}
                            </span>
                          </div>{' '}
                        </div>{' '}
                        <div style={{ flex: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {v.d?.canDel ? (
                            <>
                              <button
                                type="button"
                                data-slot="button"
                                data-cv-mut=""
                                onClick={v.d?.askDel}
                                style={{
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 18px',
                                  background: 'rgba(255,255,255,.16)',
                                  color: '#fff',
                                  border: '1px solid rgba(255,255,255,.45)',
                                  fontSize: '14px',
                                  fontWeight: '500',
                                  cursor: 'pointer',
                                }}
                              >
                                {$t(v.d?.delLabel)}
                              </button>
                            </>
                          ) : null}
                          {v.d?.canEdit ? (
                            <>
                              <button
                                type="button"
                                data-cv-mut=""
                                onClick={v.d?.edit}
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
                                {'Edit'}
                              </button>
                            </>
                          ) : null}
                          <button
                            type="button"
                            data-slot="button"
                            data-cv-mut=""
                            onClick={v.d?.openFund}
                            style={{
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 18px',
                              background: '#fff',
                              color: 'var(--primary)',
                              border: 'none',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            {'Funding'}
                          </button>
                        </div>{' '}
                      </div>{' '}
                    </section>{' '}
                    {v.d?.vhist?.has ? (
                      <>
                        <details
                          style={{
                            padding: '16px 20px',
                            borderRadius: '20px',
                            background: 'var(--glass-bg)',
                            border: '1px solid var(--glass-border)',
                            boxShadow: 'var(--glass-shadow)',
                          }}
                        >
                          <summary style={{ cursor: 'pointer', fontSize: '15px', fontWeight: '600' }}>
                            {'Change history'}
                          </summary>
                          <ol
                            style={{
                              margin: '12px 0 0',
                              padding: '0',
                              listStyle: 'none',
                              display: 'flex',
                              flexDirection: 'column',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                              background: 'var(--card)',
                            }}
                          >
                            {$for(v, v.d?.vhist?.items, 'h', (v) => (
                              <>
                                <li
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '4px 16px',
                                    padding: '12px 16px',
                                    borderBottom: '1px solid var(--border)',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                  }}
                                >
                                  <span
                                    style={{
                                      flex: '0 0 140px',
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.h?.at)}
                                  </span>
                                  <div
                                    style={{
                                      flex: '1 1 260px',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '2px',
                                    }}
                                  >
                                    <span style={{ fontWeight: '500' }}>
                                      <>
                                        {$t(v.h?.act)}
                                        {' · '}
                                        {$t(v.h?.who)}
                                      </>
                                    </span>
                                    <span style={{ color: 'var(--muted-foreground)', overflowWrap: 'anywhere' }}>
                                      {$t(v.h?.ch)}
                                    </span>
                                  </div>
                                </li>
                              </>
                            ))}
                          </ol>
                        </details>
                      </>
                    ) : null}{' '}
                    {v.d?.ved?.open ? (
                      <>
                        <div
                          data-slot="sheet-overlay"
                          onClick={v.d?.ved?.close}
                          style={{ position: 'fixed', inset: '0', zIndex: '70', background: 'rgba(0,0,0,.5)' }}
                        />
                        <aside
                          data-side="right"
                          data-slot="sheet-content"
                          data-ub-drawer="md"
                          role="dialog"
                          aria-modal="true"
                          aria-labelledby="ved-t"
                          onClick={v.d?.ved?.stop}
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
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '16px',
                              padding: '24px 28px 20px',
                            }}
                          >
                            <div
                              style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}
                            >
                              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                                <span
                                  id="ved-t"
                                  style={{
                                    fontSize: '22px',
                                    lineHeight: '30px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.02em',
                                  }}
                                >
                                  {'Edit value proposition'}
                                </span>
                                <span
                                  data-ub-dw-tip=""
                                  data-info-tip={v.d?.ved?.sub}
                                  tabindex="0"
                                  role="img"
                                  aria-label={v.d?.ved?.sub}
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
                              onClick={v.d?.ved?.close}
                              style={{
                                width: '40px',
                                height: '40px',
                                padding: '0',
                                flex: 'none',
                                borderRadius: '999px',
                              }}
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
                            {v.d?.ved?.live ? (
                              <>
                                <div
                                  role="note"
                                  style={{
                                    display: 'flex',
                                    gap: '8px',
                                    padding: '12px 14px',
                                    borderRadius: '14px',
                                    background: 'var(--status-info-bg)',
                                    border: '1px solid var(--status-info-border)',
                                    color: 'var(--status-info-fg)',
                                    fontSize: '13px',
                                    lineHeight: '18px',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="info" />
                                  <span style={{ flex: '1', minWidth: '0' }}>{$t(v.d?.ved?.liveNote)}</span>
                                </div>
                              </>
                            ) : null}{' '}
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                {'Name'}
                                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                  {'*'}
                                </span>
                              </span>
                              <input
                                data-slot="input"
                                type="text"
                                value={$val(v.d?.ved?.f?.name)}
                                onChange={v.d?.ved?.set?.name}
                                aria-invalid={v.d?.ved?.e?.name?.inv}
                                style={{
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px',
                                  boxSizing: 'border-box',
                                }}
                              />
                              {v.d?.ved?.e?.name?.has ? (
                                <>
                                  <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                    {$t(v.d?.ved?.e?.name?.text)}
                                  </span>
                                </>
                              ) : null}
                            </label>{' '}
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  gap: '8px',
                                  fontSize: '13px',
                                  fontWeight: '500',
                                }}
                              >
                                <span>{'Description'}</span>
                                <span
                                  style={{
                                    fontWeight: '400',
                                    color: 'var(--muted-foreground)',
                                    fontVariantNumeric: 'tabular-nums',
                                  }}
                                >
                                  {$t(v.d?.ved?.sumCount)}
                                </span>
                              </span>
                              <textarea
                                data-slot="textarea"
                                value={$val(v.d?.ved?.f?.summary)}
                                onChange={v.d?.ved?.set?.summary}
                                rows="3"
                                maxlength="240"
                                style={{ borderRadius: '16px', padding: '10px 16px', resize: 'vertical' }}
                              />
                            </label>{' '}
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                {'Unit name'}
                                <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                  {'*'}
                                </span>
                              </span>
                              <input
                                data-slot="input"
                                type="text"
                                value={$val(v.d?.ved?.f?.unit)}
                                onChange={v.d?.ved?.set?.unit}
                                aria-invalid={v.d?.ved?.e?.unit?.inv}
                                placeholder="e.g. TCB Point"
                                style={{
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px',
                                  boxSizing: 'border-box',
                                }}
                              />
                              {v.d?.ved?.e?.unit?.has ? (
                                <>
                                  <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                    {$t(v.d?.ved?.e?.unit?.text)}
                                  </span>
                                </>
                              ) : null}
                            </label>{' '}
                            <div
                              style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '12px' }}
                            >
                              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                  {'Valid from'}
                                </span>
                                <input
                                  data-slot="input"
                                  type="date"
                                  value={$val(v.d?.ved?.f?.from)}
                                  onChange={v.d?.ved?.set?.from}
                                  style={{
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 16px',
                                    boxSizing: 'border-box',
                                  }}
                                />
                              </label>
                              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                  {'Valid until'}
                                </span>
                                <input
                                  data-slot="input"
                                  type="date"
                                  value={$val(v.d?.ved?.f?.to)}
                                  onChange={v.d?.ved?.set?.to}
                                  aria-invalid={v.d?.ved?.e?.to?.inv}
                                  style={{
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 16px',
                                    boxSizing: 'border-box',
                                  }}
                                />
                                {v.d?.ved?.e?.to?.has ? (
                                  <>
                                    <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                      {$t(v.d?.ved?.e?.to?.text)}
                                    </span>
                                  </>
                                ) : null}
                              </label>
                            </div>{' '}
                            {v.d?.ved?.hasRate ? (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '8px 12px',
                                    paddingTop: '20px',
                                    borderTop: '1px solid var(--border)',
                                  }}
                                >
                                  <div
                                    style={{
                                      flex: '1 1 240px',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '2px',
                                    }}
                                  >
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>
                                      <>
                                        {'Exchange rate · '}
                                        {$t(v.d?.ved?.rate)}
                                      </>
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                    >
                                      {'Changes go through a new rate version with an effective date.'}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    data-slot="button"
                                    data-variant="outline"
                                    data-size="sm"
                                    onClick={v.d?.ved?.newRate}
                                    style={{ height: '32px', borderRadius: '999px', padding: '0 14px', flex: 'none' }}
                                  >
                                    {'New rate version'}
                                  </button>
                                </div>
                              </>
                            ) : null}{' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '8px 12px',
                                paddingTop: '20px',
                                borderTop: '1px solid var(--border)',
                              }}
                            >
                              <div
                                style={{
                                  flex: '1 1 240px',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '2px',
                                }}
                              >
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>{'Funding'}</span>
                                <span
                                  style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                >
                                  {'Who receives this value, the funding source and expiry.'}
                                </span>
                              </div>
                              <button
                                type="button"
                                data-slot="button"
                                data-variant="outline"
                                data-size="sm"
                                onClick={v.d?.ved?.fund}
                                style={{ flex: 'none', borderRadius: '999px', padding: '0 14px', gap: '6px' }}
                              >
                                <Ext $c={DS.Icon} name="pencil" />
                                {'Edit funding'}
                              </button>
                            </div>{' '}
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
                              onClick={v.d?.ved?.close}
                              style={{ height: '44px', borderRadius: '999px', padding: '0 20px' }}
                            >
                              {'Cancel'}
                            </button>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="default"
                              disabled={v.d?.ved?.saveDisabled}
                              onClick={v.d?.ved?.save}
                              style={{ height: '44px', borderRadius: '999px', padding: '0 24px' }}
                            >
                              {'Save changes'}
                            </button>
                          </div>{' '}
                        </aside>
                      </>
                    ) : null}{' '}
                    {v.d?.vdl?.open ? (
                      <>
                        <div
                          data-slot="alert-dialog-overlay"
                          onClick={v.d?.vdl?.cancel}
                          style={{ position: 'fixed', inset: '0', zIndex: '72', background: 'rgba(0,0,0,.5)' }}
                        />
                        <div
                          data-size="default"
                          data-inline=""
                          data-slot="alert-dialog-content"
                          role="alertdialog"
                          aria-modal="true"
                          aria-labelledby="vdl-t"
                          onClick={v.d?.vdl?.stop}
                          style={{
                            position: 'fixed',
                            zIndex: '73',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%,-50%)',
                            width: 'min(520px, calc(100vw - 32px))',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            padding: '24px',
                            borderRadius: '24px',
                            background: 'var(--card)',
                            color: 'var(--foreground)',
                            boxShadow: 'var(--shadow-lg)',
                          }}
                        >
                          <span id="vdl-t" style={{ fontSize: '18px', lineHeight: '26px', fontWeight: '600' }}>
                            {$t(v.d?.vdl?.title)}
                          </span>
                          <span style={{ fontSize: '14px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                            {$t(v.d?.vdl?.desc)}
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: '8px' }}>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="outline"
                              onClick={v.d?.vdl?.cancel}
                              style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                            >
                              {'Cancel'}
                            </button>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="destructive"
                              onClick={v.d?.vdl?.ok}
                              style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                            >
                              {$t(v.d?.vdl?.okLabel)}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : null}{' '}
                  </>
                ) : null}{' '}
                {v.notDetail ? (
                  <>
                    {' '}
                    <div
                      data-variant="line"
                      data-slot="tabs-list"
                      role="tablist"
                      data-ub-tabs=""
                      aria-label="Customer Value sections"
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
                              `flex:none;height:38px;padding:0 16px;border:none;border-radius:999px;cursor:pointer;font-size:14px;white-space:nowrap;font-weight:${v.t?.fw ?? ''};background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''}`,
                            )}
                          >
                            {$t(v.t?.label)}
                          </button>
                        </>
                      ))}{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.isVps ? (
                  <>
                    {' '}
                    <section
                      aria-label="Value propositions"
                      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
                    >
                      {' '}
                      {v.isList ? (
                        <>
                          {' '}
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                            {' '}
                            <span style={{ position: 'relative', display: 'flex', flex: '1 1 220px', minWidth: '0' }}>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  left: '16px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  display: 'flex',
                                  color: 'var(--muted-foreground)',
                                  pointerEvents: 'none',
                                }}
                              >
                                <Ext $c={DS.Icon} name="search" />
                              </span>
                              <input
                                type="search"
                                data-slot="input"
                                aria-label="Search value propositions"
                                placeholder="Search by name or code"
                                value={$val(v.vf?.q)}
                                onChange={v.vf?.setQ}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 16px 0 42px',
                                }}
                              />
                            </span>
                            <span style={{ position: 'relative', display: 'flex', flex: '0 0 170px' }}>
                              <select
                                id="vf-t"
                                aria-label="Filter by type"
                                data-slot="input"
                                value={$val(v.vf?.type)}
                                onChange={v.vf?.setType}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 40px 0 16px',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.vf?.typeOpts, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)} selected={v.o?.sel}>
                                      {$t(v.o?.l)}
                                    </option>
                                  </>
                                ))}
                              </select>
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
                              </span>
                            </span>
                            <span style={{ position: 'relative', display: 'flex', flex: '0 0 170px' }}>
                              <select
                                id="vf-s"
                                aria-label="Filter by status"
                                data-slot="input"
                                value={$val(v.vf?.st)}
                                onChange={v.vf?.setSt}
                                style={{
                                  width: '100%',
                                  height: '40px',
                                  borderRadius: '999px',
                                  padding: '0 40px 0 16px',
                                  appearance: 'none',
                                  WebkitAppearance: 'none',
                                  cursor: 'pointer',
                                }}
                              >
                                {$for(v, v.vf?.stOpts, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)} selected={v.o?.sel}>
                                      {$t(v.o?.l)}
                                    </option>
                                  </>
                                ))}
                              </select>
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
                              </span>
                            </span>{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      {v.isDetail ? (
                        <>
                          {' '}
                          <div
                            data-variant="line"
                            data-slot="tabs-list"
                            role="tablist"
                            data-ub-tabs=""
                            aria-label="Value proposition sections"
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
                            {$for(v, v.dtabs, 't', (v) => (
                              <>
                                <button
                                  data-state={v.t?.st}
                                  data-slot="tabs-trigger"
                                  type="button"
                                  role="tab"
                                  aria-selected={v.t?.sel}
                                  onClick={v.t?.go}
                                  style={$css(
                                    `flex:none;height:38px;padding:0 16px;border:none;border-radius:999px;cursor:pointer;font-size:14px;white-space:nowrap;font-weight:${v.t?.fw ?? ''};background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''}`,
                                  )}
                                >
                                  {$t(v.t?.label)}
                                </button>
                              </>
                            ))}{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      {v.xr?.show ? (
                        <>
                          {' '}
                          <div
                            data-cv-mut=""
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px',
                              padding: '24px 28px',
                              borderRadius: '28px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                                gap: '4px 16px',
                              }}
                            >
                              <h3
                                style={{
                                  margin: '0',
                                  fontSize: '20px',
                                  lineHeight: '28px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {'Update exchange rate'}
                              </h3>
                              <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                                {
                                  'A new rate is saved as the next version and applies only after a checker approves it.'
                                }
                              </span>
                            </div>{' '}
                            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '10px' }}>
                              {' '}
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  flex: '1 1 180px',
                                  minWidth: '0',
                                }}
                              >
                                <label data-slot="label" htmlFor="xr-v" style={{ fontSize: '13px', fontWeight: '500' }}>
                                  {'1 point ='}
                                </label>
                                <span style={{ position: 'relative', display: 'flex' }}>
                                  <input
                                    id="xr-v"
                                    data-slot="input"
                                    inputMode="numeric"
                                    value={$val(v.xr?.val)}
                                    onChange={v.xr?.setVal}
                                    aria-invalid={v.xr?.e?.val}
                                    placeholder="e.g. 1000"
                                    style={{
                                      width: '100%',
                                      boxSizing: 'border-box',
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 52px 0 16px',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  />
                                  <span
                                    style={{
                                      position: 'absolute',
                                      right: '16px',
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    {'VND'}
                                  </span>
                                </span>
                              </div>{' '}
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  flex: '1 1 150px',
                                  minWidth: '0',
                                }}
                              >
                                <label data-slot="label" htmlFor="xr-r" style={{ fontSize: '13px', fontWeight: '500' }}>
                                  {'Rounding'}
                                </label>
                                <span style={{ position: 'relative', display: 'flex' }}>
                                  <select
                                    id="xr-r"
                                    data-slot="input"
                                    value={$val(v.xr?.rnd)}
                                    onChange={v.xr?.setRnd}
                                    style={{
                                      width: '100%',
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 40px 0 16px',
                                      appearance: 'none',
                                      WebkitAppearance: 'none',
                                      cursor: 'pointer',
                                    }}
                                  >
                                    {$for(v, v.xr?.rndOpts, 'o', (v) => (
                                      <>
                                        <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                      </>
                                    ))}
                                  </select>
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
                                  </span>
                                </span>
                              </div>{' '}
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '6px',
                                  flex: '1 1 170px',
                                  minWidth: '0',
                                }}
                              >
                                <label data-slot="label" htmlFor="xr-d" style={{ fontSize: '13px', fontWeight: '500' }}>
                                  {'Effective start date'}
                                </label>
                                <input
                                  id="xr-d"
                                  data-slot="input"
                                  type="date"
                                  value={$val(v.xr?.from)}
                                  onChange={v.xr?.setFrom}
                                  aria-invalid={v.xr?.e?.from}
                                  style={{
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 16px',
                                  }}
                                />
                              </div>{' '}
                              <button
                                type="button"
                                data-slot="button"
                                data-variant="default"
                                data-cv-mut=""
                                onClick={v.xr?.submit}
                                style={{ flex: 'none', height: '40px', borderRadius: '999px', padding: '0 18px' }}
                              >
                                {'Save & submit rate'}
                              </button>{' '}
                              {v.xr?.cf?.open ? (
                                <>
                                  <div
                                    data-slot="alert-dialog-overlay"
                                    onClick={v.xr?.cf?.cancel}
                                    style={{
                                      position: 'fixed',
                                      inset: '0',
                                      zIndex: '70',
                                      background: 'rgba(0,0,0,.5)',
                                    }}
                                  />
                                  <div
                                    data-size="default"
                                    data-inline=""
                                    data-slot="alert-dialog-content"
                                    role="alertdialog"
                                    aria-modal="true"
                                    aria-labelledby="xr-cf-t"
                                    aria-describedby="xr-cf-d"
                                    style={{
                                      position: 'fixed',
                                      zIndex: '71',
                                      top: '50%',
                                      left: '50%',
                                      transform: 'translate(-50%,-50%)',
                                      width: 'min(640px, calc(100vw - 32px))',
                                      maxHeight: 'calc(100vh - 32px)',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '18px',
                                      padding: '24px',
                                      borderRadius: '24px',
                                      background: 'var(--card)',
                                      color: 'var(--foreground)',
                                      boxShadow: 'var(--shadow-lg)',
                                      overflow: 'auto',
                                    }}
                                  >
                                    {' '}
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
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
                                          background: 'var(--status-warning-bg)',
                                          color: 'var(--status-warning-fg)',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="triangle-alert" />
                                      </span>
                                      <div
                                        style={{
                                          flex: '1',
                                          minWidth: '0',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '6px',
                                        }}
                                      >
                                        <span
                                          id="xr-cf-t"
                                          style={{ fontSize: '18px', lineHeight: '26px', fontWeight: '600' }}
                                        >
                                          {$t(v.xr?.cf?.title)}
                                        </span>
                                        <span
                                          id="xr-cf-d"
                                          style={{
                                            fontSize: '14px',
                                            lineHeight: '20px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.xr?.cf?.desc)}
                                        </span>
                                      </div>
                                    </div>{' '}
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        border: '1px solid var(--border)',
                                        borderRadius: '16px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      {' '}
                                      {$for(v, v.xr?.cf?.items, 'p', (v) => (
                                        <>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '6px',
                                              padding: '12px 16px',
                                              borderBottom: '1px solid var(--border)',
                                            }}
                                          >
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                alignItems: 'center',
                                                gap: '6px 10px',
                                              }}
                                            >
                                              <span
                                                style={{
                                                  flex: '1 1 200px',
                                                  minWidth: '0',
                                                  fontSize: '14px',
                                                  lineHeight: '20px',
                                                  fontWeight: '600',
                                                }}
                                              >
                                                {$t(v.p?.name)}
                                              </span>
                                              <span
                                                style={$css(
                                                  `flex:none;display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;font-size:12px;font-weight:500;background:${v.p?.tone?.bg ?? ''};color:${v.p?.tone?.fg ?? ''};border:1px solid ${v.p?.tone?.bd ?? ''}`,
                                                )}
                                              >
                                                {$t(v.p?.st)}
                                              </span>
                                            </div>
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                gap: '4px 14px',
                                                fontSize: '13px',
                                                lineHeight: '20px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              <span style={{ fontFamily: 'var(--font-mono)' }}>{$t(v.p?.id)}</span>
                                              <span>{$t(v.p?.cl)}</span>
                                              <span>{$t(v.p?.when)}</span>
                                              <span>{$t(v.p?.rewards)}</span>
                                            </div>
                                            <span
                                              style={{
                                                fontSize: '13px',
                                                lineHeight: '20px',
                                                fontVariantNumeric: 'tabular-nums',
                                              }}
                                            >
                                              {$t(v.p?.ex)}
                                            </span>
                                          </div>
                                        </>
                                      ))}{' '}
                                    </div>{' '}
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.xr?.cf?.note)}
                                    </span>{' '}
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        justifyContent: 'flex-end',
                                        gap: '8px',
                                      }}
                                    >
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="outline"
                                        onClick={v.xr?.cf?.cancel}
                                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                                      >
                                        {'Cancel'}
                                      </button>
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="default"
                                        onClick={v.xr?.cf?.ok}
                                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                                      >
                                        {'Confirm & submit rate'}
                                      </button>
                                    </div>{' '}
                                  </div>
                                </>
                              ) : null}{' '}
                            </div>{' '}
                            {v.xr?.err?.has ? (
                              <>
                                <span
                                  role="alert"
                                  style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--destructive)' }}
                                >
                                  {$t(v.xr?.err?.text)}
                                </span>
                              </>
                            ) : null}{' '}
                            {v.xr?.msg?.has ? (
                              <>
                                <span
                                  role="status"
                                  style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--status-success-fg)' }}
                                >
                                  {$t(v.xr?.msg?.text)}
                                </span>
                              </>
                            ) : null}{' '}
                          </div>{' '}
                          <div
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '16px',
                              padding: '24px 28px',
                              borderRadius: '28px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                                gap: '4px 16px',
                              }}
                            >
                              <h3
                                style={{
                                  margin: '0',
                                  fontSize: '20px',
                                  lineHeight: '28px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {'Version history'}
                              </h3>
                              <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                                {'Every configured rate, which one is in use, and the policies it applies to.'}
                              </span>
                            </div>{' '}
                            <div
                              role="search"
                              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}
                            >
                              <span style={{ position: 'relative', display: 'flex', flex: '2 1 260px', minWidth: '0' }}>
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: 'absolute',
                                    left: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    display: 'flex',
                                    color: 'var(--muted-foreground)',
                                    pointerEvents: 'none',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="search" />
                                </span>
                                <input
                                  data-slot="input"
                                  type="search"
                                  aria-label="Search rate versions"
                                  value={$val(v.xr?.f?.q)}
                                  onChange={v.xr?.f?.setQ}
                                  placeholder="Search rate ID, version, value…"
                                  style={{
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 16px 0 42px',
                                  }}
                                />
                              </span>
                              <span style={{ position: 'relative', display: 'flex', flex: '1 1 180px', minWidth: '0' }}>
                                <select
                                  data-slot="input"
                                  aria-label="Filter by status"
                                  value={$val(v.xr?.f?.st)}
                                  onChange={v.xr?.f?.setSt}
                                  style={{
                                    width: '100%',
                                    height: '40px',
                                    borderRadius: '999px',
                                    padding: '0 40px 0 16px',
                                    appearance: 'none',
                                    WebkitAppearance: 'none',
                                    cursor: 'pointer',
                                  }}
                                >
                                  {$for(v, v.xr?.f?.opts, 'o', (v) => (
                                    <>
                                      <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                    </>
                                  ))}
                                </select>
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
                                </span>
                              </span>
                            </div>{' '}
                            <div
                              data-slot="table-container"
                              style={{
                                minWidth: '0',
                                overflowX: 'auto',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                background: 'var(--background)',
                              }}
                            >
                              {' '}
                              <table data-slot="table" style={{ width: '100%', minWidth: '1000px' }}>
                                {' '}
                                <thead data-slot="table-header">
                                  <tr data-slot="table-row">
                                    <th data-slot="table-head">{'Program'}</th>
                                    <th data-slot="table-head">{'Rate ID · version'}</th>
                                    <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                      {'1 point ='}
                                    </th>
                                    <th data-slot="table-head">{'Rounding'}</th>
                                    <th data-slot="table-head">{'Effective'}</th>
                                    <th data-slot="table-head">{'Status'}</th>
                                    <th data-slot="table-head">{'Applied to policies'}</th>
                                    <th data-slot="table-head">
                                      <span
                                        style={{
                                          position: 'absolute',
                                          width: '1px',
                                          height: '1px',
                                          overflow: 'hidden',
                                          clip: 'rect(0 0 0 0)',
                                        }}
                                      >
                                        {'Actions'}
                                      </span>
                                    </th>
                                  </tr>
                                </thead>{' '}
                                <tbody data-slot="table-body">
                                  {' '}
                                  {v.xr?.none ? (
                                    <>
                                      <tr data-slot="table-row">
                                        <td
                                          data-slot="table-cell"
                                          colspan="8"
                                          style={{ color: 'var(--muted-foreground)' }}
                                        >
                                          {'No rate matches.'}
                                        </td>
                                      </tr>
                                    </>
                                  ) : null}{' '}
                                  {$for(v, v.xr?.rows, 'r', (v) => (
                                    <>
                                      <tr data-slot="table-row">
                                        {' '}
                                        <td data-slot="table-cell" style={{ fontWeight: '500' }}>
                                          {$t(v.r?.prog)}
                                        </td>{' '}
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '13px',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.r?.idv)}
                                        </td>{' '}
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            textAlign: 'right',
                                            fontVariantNumeric: 'tabular-nums',
                                            whiteSpace: 'nowrap',
                                            fontWeight: '600',
                                          }}
                                        >
                                          {$t(v.r?.val)}
                                        </td>{' '}
                                        <td
                                          data-slot="table-cell"
                                          style={{ whiteSpace: 'nowrap', color: 'var(--muted-foreground)' }}
                                        >
                                          {$t(v.r?.rnd)}
                                        </td>{' '}
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            whiteSpace: 'nowrap',
                                            color: 'var(--muted-foreground)',
                                            fontVariantNumeric: 'tabular-nums',
                                          }}
                                        >
                                          {$t(v.r?.eff)}
                                        </td>{' '}
                                        <td data-slot="table-cell">
                                          <span
                                            style={$css(
                                              `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.r?.tone?.bg ?? ''};color:${v.r?.tone?.fg ?? ''};border:1px solid ${v.r?.tone?.bd ?? ''}`,
                                            )}
                                          >
                                            <span
                                              style={$css(
                                                `width:6px;height:6px;border-radius:999px;background:${v.r?.tone?.dot ?? ''}`,
                                              )}
                                            />
                                            {$t(v.r?.st)}
                                          </span>
                                        </td>{' '}
                                        <td data-slot="table-cell" style={{ minWidth: '220px' }}>
                                          <div
                                            style={{
                                              display: 'flex',
                                              flexDirection: 'column',
                                              alignItems: 'flex-start',
                                              gap: '4px',
                                            }}
                                          >
                                            {v.r?.inUse ? (
                                              <>
                                                <span
                                                  style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    height: '22px',
                                                    padding: '0 8px',
                                                    borderRadius: '999px',
                                                    fontSize: '12px',
                                                    fontWeight: '500',
                                                    background: 'var(--status-success-bg)',
                                                    color: 'var(--status-success-fg)',
                                                    border: '1px solid var(--status-success-border)',
                                                  }}
                                                >
                                                  {'In use'}
                                                </span>
                                              </>
                                            ) : null}
                                            <span
                                              style={{
                                                fontSize: '13px',
                                                lineHeight: '20px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.r?.policies)}
                                            </span>
                                          </div>
                                        </td>{' '}
                                        <td data-slot="table-cell">
                                          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                            {v.r?.pending ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="outline"
                                                  data-size="sm"
                                                  data-cv-mut=""
                                                  onClick={v.r?.approve}
                                                  style={{
                                                    borderRadius: '999px',
                                                    padding: '0 14px',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {'Approve as checker (demo)'}
                                                </button>
                                              </>
                                            ) : null}
                                          </div>
                                        </td>{' '}
                                      </tr>
                                    </>
                                  ))}{' '}
                                </tbody>{' '}
                              </table>
                              {v.tb_vxr?.pg?.show ? (
                                <>
                                  <div
                                    data-slot="data-table-footer"
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'center',
                                      gap: '12px',
                                      padding: '10px 16px',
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
                                      {$t(v.tb_vxr?.pg?.range)}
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
                                            onClick={v.tb_vxr?.pg?.prev}
                                            disabled={v.tb_vxr?.pg?.prevDis}
                                            aria-label="Go to previous page"
                                            style={$css(
                                              `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vxr?.pg?.prevOp ?? ''}`,
                                            )}
                                            className={$cx(undefined, P1)}
                                          >
                                            <Ext $c={DS.Icon} name="chevron-left" />
                                            <span>{'Previous'}</span>
                                          </button>
                                        </li>
                                        {$for(v, v.tb_vxr?.pg?.items, 'it', (v) => (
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
                                                    className={$cx(undefined, P1)}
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
                                            onClick={v.tb_vxr?.pg?.next}
                                            disabled={v.tb_vxr?.pg?.nextDis}
                                            aria-label="Go to next page"
                                            style={$css(
                                              `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vxr?.pg?.nextOp ?? ''}`,
                                            )}
                                            className={$cx(undefined, P1)}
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
                      {v.xr?.q?.itShow ? (
                        <>
                          <section
                            aria-label="Integration test"
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '14px',
                              padding: '20px',
                              borderRadius: '20px',
                              border: '1px solid var(--border)',
                              background: 'var(--card)',
                            }}
                          >
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'baseline',
                                justifyContent: 'space-between',
                                gap: '4px 16px',
                              }}
                            >
                              <h3 style={{ margin: '0', fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                                {'Point program binding'}
                              </h3>
                              <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                                {
                                  'Run the test to make this program Live. It then appears in Redemption pricing for pricing policies.'
                                }
                              </span>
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
                              <table data-slot="table" style={{ width: '100%', minWidth: '900px' }}>
                                <thead data-slot="table-header">
                                  <tr data-slot="table-row">
                                    <th data-slot="table-head">{'Program'}</th>
                                    <th data-slot="table-head">{'Point currency'}</th>
                                    <th data-slot="table-head">{'Balance source'}</th>
                                    <th data-slot="table-head">{'Debit method'}</th>
                                    <th data-slot="table-head">{'Integration'}</th>
                                    <th data-slot="table-head">
                                      <span
                                        style={{
                                          position: 'absolute',
                                          width: '1px',
                                          height: '1px',
                                          overflow: 'hidden',
                                          clip: 'rect(0 0 0 0)',
                                        }}
                                      >
                                        {'Actions'}
                                      </span>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  <tr data-slot="table-row">
                                    {' '}
                                    <td data-slot="table-cell" style={{ minWidth: '200px' }}>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontWeight: '600' }}>{$t(v.xr?.q?.it?.name)}</span>
                                        <span
                                          style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.xr?.q?.it?.vpId)}
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', whiteSpace: 'nowrap' }}
                                    >
                                      {$t(v.xr?.q?.it?.cur)}
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ minWidth: '160px' }}>
                                      {$t(v.xr?.q?.it?.source)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span style={{ position: 'relative', display: 'flex', minWidth: '180px' }}>
                                        <select
                                          data-slot="input"
                                          aria-label="Debit method"
                                          value={$val(v.xr?.q?.it?.dm)}
                                          onChange={v.xr?.q?.it?.setDm}
                                          disabled={v.xr?.q?.itBusy}
                                          style={{
                                            width: '100%',
                                            height: '36px',
                                            borderRadius: '999px',
                                            padding: '0 36px 0 14px',
                                            appearance: 'none',
                                            WebkitAppearance: 'none',
                                            cursor: 'pointer',
                                          }}
                                        >
                                          {$for(v, v.xr?.q?.it?.dmOpts, 'o', (v) => (
                                            <>
                                              <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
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
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ minWidth: '280px' }}>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          alignItems: 'flex-start',
                                          gap: '6px',
                                        }}
                                      >
                                        <span
                                          style={$css(
                                            `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.xr?.q?.it?.tone?.bg ?? ''};color:${v.xr?.q?.it?.tone?.fg ?? ''};border:1px solid ${v.xr?.q?.it?.tone?.bd ?? ''}`,
                                          )}
                                        >
                                          <span
                                            style={$css(
                                              `width:6px;height:6px;border-radius:999px;background:${v.xr?.q?.it?.tone?.dot ?? ''}`,
                                            )}
                                          />
                                          {$t(v.xr?.q?.it?.st)}
                                        </span>
                                        {v.xr?.q?.it?.live ? (
                                          <>
                                            <span
                                              style={{
                                                fontSize: '13px',
                                                lineHeight: '20px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {
                                                '✓ Program Active in Customer Value · ✓ Balance lookup (simulated) · ✓ Debit / refund (simulated)'
                                              }
                                            </span>
                                          </>
                                        ) : null}
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                        <button
                                          type="button"
                                          data-slot="button"
                                          data-variant="outline"
                                          data-size="sm"
                                          disabled={v.xr?.q?.itBusy}
                                          onClick={v.xr?.q?.itTest}
                                          style={{ borderRadius: '999px', padding: '0 14px', whiteSpace: 'nowrap' }}
                                        >
                                          {$t(v.xr?.q?.itLabel)}
                                        </button>
                                      </div>
                                    </td>{' '}
                                  </tr>
                                </tbody>
                              </table>
                            </div>{' '}
                          </section>
                        </>
                      ) : null}{' '}
                      {v.isList ? (
                        <>
                          {' '}
                          {v.vf?.none ? (
                            <>
                              <div
                                role="status"
                                style={{
                                  padding: '24px',
                                  borderRadius: '20px',
                                  border: '1px dashed var(--border)',
                                  fontSize: '14px',
                                  color: 'var(--muted-foreground)',
                                }}
                              >
                                {'No value propositions match these filters.'}
                              </div>
                            </>
                          ) : null}{' '}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,360px),1fr))',
                              gap: '14px',
                            }}
                          >
                            {' '}
                            {$for(v, v.vps, 'v', (v) => (
                              <>
                                <button
                                  type="button"
                                  onClick={v.v?.open}
                                  aria-label={v.v?.aria}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    padding: '20px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--glass-border, var(--border))',
                                    background:
                                      'linear-gradient(100deg, var(--card) 0%, var(--card) 28%, color-mix(in oklab, var(--primary) 6%, var(--card)) 60%, color-mix(in oklab, var(--primary) 13%, var(--card)) 100%)',
                                    boxShadow: 'var(--glass-shadow, none)',
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                    color: 'inherit',
                                    font: 'inherit',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    isolation: 'isolate',
                                  }}
                                  className={$cx(undefined, P2)}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      position: 'absolute',
                                      inset: '0',
                                      zIndex: '-1',
                                      pointerEvents: 'none',
                                      opacity: '.3',
                                      mixBlendMode: 'multiply',
                                      backgroundImage: "url('assets/brand/cv-card-pattern.png')",
                                      backgroundSize: 'cover',
                                      backgroundPosition: 'right center',
                                      WebkitMaskImage:
                                        'linear-gradient(90deg, transparent 0%, transparent 12%, #000 100%)',
                                      maskImage: 'linear-gradient(90deg, transparent 0%, transparent 12%, #000 100%)',
                                    }}
                                  />{' '}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span
                                      aria-hidden="true"
                                      style={{
                                        flex: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        color: 'var(--foreground)',
                                      }}
                                    >
                                      <Ext $c={DS.Icon} name={v.v?.icon} size="22" />
                                    </span>
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        height: '24px',
                                        padding: '0 10px',
                                        borderRadius: '999px',
                                        fontSize: '12px',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                        background: 'var(--muted)',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      {$t(v.v?.type)}
                                    </span>
                                    <span
                                      style={$css(
                                        `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.v?.tone?.bg ?? ''};color:${v.v?.tone?.fg ?? ''};border:1px solid ${v.v?.tone?.bd ?? ''}`,
                                      )}
                                    >
                                      <span
                                        style={$css(
                                          `width:6px;height:6px;border-radius:999px;background:${v.v?.tone?.dot ?? ''}`,
                                        )}
                                      />
                                      {$t(v.v?.st)}
                                    </span>
                                    <span style={{ flex: '1' }} />
                                    <span
                                      aria-hidden="true"
                                      style={{ display: 'flex', color: 'var(--muted-foreground)' }}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-right" />
                                    </span>
                                  </div>{' '}
                                  <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>
                                    {$t(v.v?.name)}
                                  </span>{' '}
                                  <span
                                    style={{
                                      fontSize: '14px',
                                      lineHeight: '22px',
                                      color: 'var(--muted-foreground)',
                                      display: '-webkit-box',
                                      WebkitBoxOrient: 'vertical',
                                      WebkitLineClamp: '2',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    {$t(v.v?.summary)}
                                  </span>{' '}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      gap: '6px',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        height: '24px',
                                        padding: '0 10px',
                                        borderRadius: '999px',
                                        background: 'var(--muted)',
                                        color: 'var(--foreground)',
                                        fontSize: '12px',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.v?.custText)}
                                    </span>
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        height: '24px',
                                        padding: '0 10px',
                                        borderRadius: '999px',
                                        background: 'var(--muted)',
                                        color: 'var(--foreground)',
                                        fontSize: '12px',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.v?.outText)}
                                    </span>
                                    <span
                                      style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        height: '24px',
                                        padding: '0 10px',
                                        borderRadius: '999px',
                                        background: 'var(--muted)',
                                        color: 'var(--foreground)',
                                        fontSize: '12px',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.v?.rateText)}
                                    </span>
                                  </div>{' '}
                                </button>
                              </>
                            ))}{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      {v.isDetail ? (
                        <>
                          {' '}
                          {v.dt?.overview ? (
                            <>
                              <section
                                aria-label="Overview"
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                  padding: '24px 28px',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <h2
                                  style={{
                                    margin: '0',
                                    fontSize: '20px',
                                    lineHeight: '28px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Overview'}
                                </h2>{' '}
                                <div
                                  role="table"
                                  aria-label="Value proposition info"
                                  style={{
                                    border: '1px solid var(--border)',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    background: 'var(--card)',
                                  }}
                                >
                                  <div
                                    style={{
                                      marginBottom: '-1px',
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                      gridTemplateRows: 'repeat(4,auto)',
                                      gridAutoFlow: 'column',
                                      columnGap: '1px',
                                      background: 'var(--border)',
                                    }}
                                  >
                                    {' '}
                                    {$for(v, v.d?.facts, 'f', (v) => (
                                      <>
                                        <div
                                          role="row"
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            gap: '4px 16px',
                                            padding: '12px 18px',
                                            borderBottom: '1px solid var(--border)',
                                            minWidth: '0',
                                            background: 'var(--card)',
                                          }}
                                        >
                                          <span
                                            role="rowheader"
                                            style={{
                                              flex: '0 0 170px',
                                              maxWidth: '100%',
                                              fontSize: '13px',
                                              lineHeight: '20px',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {$t(v.f?.k)}
                                          </span>
                                          <div
                                            role="cell"
                                            style={{
                                              flex: '1 1 240px',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexWrap: 'wrap',
                                              alignItems: 'center',
                                              gap: '4px 10px',
                                            }}
                                          >
                                            {v.f?.isBadge ? (
                                              <>
                                                <span
                                                  style={$css(
                                                    `align-self:flex-start;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.f?.tone?.bg ?? ''};color:${v.f?.tone?.fg ?? ''};border:1px solid ${v.f?.tone?.bd ?? ''}`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:${v.f?.tone?.dot ?? ''}`,
                                                    )}
                                                  />
                                                  {$t(v.f?.v)}
                                                </span>
                                              </>
                                            ) : null}
                                            {v.f?.isText ? (
                                              <>
                                                <span
                                                  style={{
                                                    fontSize: '14px',
                                                    lineHeight: '20px',
                                                    fontWeight: '500',
                                                    fontVariantNumeric: 'tabular-nums',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.f?.v)}
                                                </span>
                                              </>
                                            ) : null}
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                lineHeight: '16px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.f?.sub)}
                                            </span>
                                          </div>
                                        </div>
                                      </>
                                    ))}{' '}
                                  </div>
                                </div>{' '}
                                <section
                                  aria-label="Current exchange rate"
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '12px 20px',
                                    padding: '16px 20px',
                                    borderRadius: '20px',
                                    border: '1px solid color-mix(in srgb, var(--primary) 25%, var(--card))',
                                    background: 'color-mix(in srgb, var(--primary) 8%, var(--card))',
                                  }}
                                >
                                  {' '}
                                  <div
                                    style={{
                                      flex: '1 1 320px',
                                      minWidth: '0',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '4px',
                                    }}
                                  >
                                    {' '}
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Exchange rate in use'}
                                    </span>{' '}
                                    {v.xr?.q?.ok ? (
                                      <>
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'baseline',
                                            gap: '4px 14px',
                                          }}
                                        >
                                          <span
                                            style={{
                                              fontSize: '20px',
                                              lineHeight: '28px',
                                              fontWeight: '600',
                                              fontVariantNumeric: 'tabular-nums',
                                            }}
                                          >
                                            {$t(v.xr?.q?.cur)}
                                          </span>
                                          <span
                                            style={{
                                              fontSize: '13px',
                                              lineHeight: '20px',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {$t(v.xr?.q?.meta)}
                                          </span>
                                        </div>
                                      </>
                                    ) : null}{' '}
                                    {v.xr?.q?.na ? (
                                      <>
                                        <span
                                          style={{
                                            fontSize: '14px',
                                            lineHeight: '20px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {'Not applicable — this value is counted in turns, not money.'}
                                        </span>
                                      </>
                                    ) : null}{' '}
                                  </div>{' '}
                                  {v.xr?.q?.hasRate ? (
                                    <>
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="ghost"
                                        aria-label="Manage exchange rate"
                                        title="Manage exchange rate"
                                        data-cv-mut=""
                                        onClick={v.xr?.q?.goRate}
                                        style={{
                                          flex: 'none',
                                          width: '40px',
                                          height: '40px',
                                          padding: '0',
                                          borderRadius: '999px',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="arrow-right" />
                                      </button>
                                    </>
                                  ) : null}
                                  {v.xr?.q?.noRate ? (
                                    <>
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="default"
                                        data-cv-mut=""
                                        onClick={v.xr?.q?.goRate}
                                        style={{
                                          flex: 'none',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 18px',
                                        }}
                                      >
                                        {'Setup Exchange Rate'}
                                      </button>
                                    </>
                                  ) : null}{' '}
                                </section>{' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '12px',
                                    padding: '18px 20px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--border)',
                                    background: 'var(--card)',
                                  }}
                                >
                                  {' '}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'baseline',
                                      gap: '4px 12px',
                                    }}
                                  >
                                    <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Funding'}</span>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {'Who financially backs this value · Finance owns the budget'}
                                    </span>
                                  </div>{' '}
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,180px),1fr))',
                                      gap: '12px 20px',
                                    }}
                                  >
                                    {$for(v, v.d?.funding, 'f', (v) => (
                                      <>
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '2px',
                                            minWidth: '0',
                                          }}
                                        >
                                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                            {$t(v.f?.k)}
                                          </span>
                                          <span
                                            style={{ fontSize: '14px', fontWeight: '600', overflowWrap: 'anywhere' }}
                                          >
                                            {$t(v.f?.v)}
                                          </span>
                                        </div>
                                      </>
                                    ))}
                                  </div>{' '}
                                </div>{' '}
                              </section>{' '}
                            </>
                          ) : null}{' '}
                          {v.dt?.earn ? (
                            <>
                              <section
                                aria-label={'Allocation & Earn'}
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                  padding: '24px 28px',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  <h2
                                    style={{
                                      margin: '0',
                                      fontSize: '20px',
                                      lineHeight: '28px',
                                      fontWeight: '600',
                                      letterSpacing: '-0.015em',
                                    }}
                                  >
                                    {'Allocation & Earn'}
                                  </h2>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.d?.earnTitle)}
                                  </span>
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
                                  <table data-slot="table" style={{ width: '100%', minWidth: '760px' }}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head">{'Rule'}</th>
                                        <th data-slot="table-head">{'Audience'}</th>
                                        <th data-slot="table-head">{'Earn'}</th>
                                        <th data-slot="table-head">{'Limit'}</th>
                                        <th data-slot="table-head">{'Expiry'}</th>
                                        <th data-slot="table-head">{'Status'}</th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {v.d?.noEarn ? (
                                        <>
                                          <tr data-slot="table-row">
                                            <td
                                              data-slot="table-cell"
                                              colspan="6"
                                              style={{ color: 'var(--muted-foreground)' }}
                                            >
                                              {'No earning rule yet.'}
                                            </td>
                                          </tr>
                                        </>
                                      ) : null}{' '}
                                      {$for(v, v.d?.earn, 'e', (v) => (
                                        <>
                                          <tr data-slot="table-row">
                                            <td data-slot="table-cell" style={{ fontWeight: '600' }}>
                                              {$t(v.e?.name)}
                                            </td>
                                            <td data-slot="table-cell">{$t(v.e?.aud)}</td>
                                            <td data-slot="table-cell">{$t(v.e?.earn)}</td>
                                            <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                              {$t(v.e?.lim)}
                                            </td>
                                            <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                              {$t(v.e?.exp)}
                                            </td>
                                            <td data-slot="table-cell">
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
                                                  border: '1px solid var(--status-success-border)',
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
                                                {'Active'}
                                              </span>
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                </div>{' '}
                              </section>{' '}
                            </>
                          ) : null}{' '}
                          {v.dt?.spend ? (
                            <>
                              <section
                                aria-label="Spending rules"
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                  padding: '24px 28px',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  <h2
                                    style={{
                                      margin: '0',
                                      fontSize: '20px',
                                      lineHeight: '28px',
                                      fontWeight: '600',
                                      letterSpacing: '-0.015em',
                                    }}
                                  >
                                    {'Spending rules'}
                                  </h2>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {'Where customers can use this value and how much.'}
                                  </span>
                                </div>{' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: 'var(--border)',
                                  }}
                                >
                                  {$for(v, v.d?.spendRules, 'f', (v) => (
                                    <>
                                      <div
                                        style={{
                                          display: 'grid',
                                          gridTemplateColumns: 'minmax(120px,200px) minmax(0,1fr)',
                                          gap: '16px',
                                          alignItems: 'baseline',
                                          padding: '14px 16px',
                                          background: 'var(--card)',
                                          minWidth: '0',
                                        }}
                                      >
                                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.f?.k)}
                                        </span>
                                        <span
                                          style={{
                                            fontSize: '14px',
                                            lineHeight: '21px',
                                            fontWeight: '600',
                                            overflowWrap: 'anywhere',
                                          }}
                                        >
                                          {$t(v.f?.v)}
                                        </span>
                                      </div>
                                    </>
                                  ))}
                                </div>{' '}
                              </section>{' '}
                            </>
                          ) : null}{' '}
                          {v.dt?.cust ? (
                            <>
                              <section
                                aria-label="Customers"
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                  padding: '24px 28px',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '12px',
                                  }}
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '4px',
                                      flex: '1 1 280px',
                                      minWidth: '0',
                                    }}
                                  >
                                    <h2
                                      style={{
                                        margin: '0',
                                        fontSize: '20px',
                                        lineHeight: '28px',
                                        fontWeight: '600',
                                        letterSpacing: '-0.015em',
                                      }}
                                    >
                                      {'Customers'}
                                    </h2>
                                    <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                      {'Balances and recent activity for this program.'}
                                    </span>
                                  </div>
                                  <span
                                    style={{
                                      position: 'relative',
                                      display: 'flex',
                                      flex: '0 1 280px',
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
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      <Ext $c={DS.Icon} name="search" />
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="search"
                                      value={$val(v.d?.dq)}
                                      onChange={v.d?.setDq}
                                      placeholder="Search customer"
                                      aria-label="Search customer"
                                      style={{
                                        width: '100%',
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px 0 42px',
                                      }}
                                    />
                                  </span>
                                </div>{' '}
                                <span
                                  style={{
                                    fontSize: '13px',
                                    lineHeight: '20px',
                                    fontWeight: '500',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {$t(v.d?.custCount)}
                                </span>{' '}
                                <div
                                  data-slot="table-container"
                                  style={{
                                    overflowX: 'auto',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    background: 'var(--background)',
                                  }}
                                >
                                  <table data-slot="table" style={{ width: '100%', minWidth: '900px' }}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head">{'Customer'}</th>
                                        <th data-slot="table-head">{'Program'}</th>
                                        <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                          {'Available'}
                                        </th>
                                        <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                          {'On hold'}
                                        </th>
                                        <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                          {'Expiring in 30 days'}
                                        </th>
                                        <th data-slot="table-head">{'Last activity'}</th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {v.d?.noCust ? (
                                        <>
                                          <tr data-slot="table-row">
                                            <td
                                              data-slot="table-cell"
                                              colspan="6"
                                              style={{ color: 'var(--muted-foreground)' }}
                                            >
                                              {'No customer matches.'}
                                            </td>
                                          </tr>
                                        </>
                                      ) : null}{' '}
                                      {$for(v, v.d?.cust, 'c', (v) => (
                                        <>
                                          <tr
                                            data-slot="table-row"
                                            onClick={v.c?.open}
                                            style={{ cursor: 'pointer' }}
                                            title="View customer wallets"
                                          >
                                            <td
                                              data-slot="table-cell"
                                              style={{ fontWeight: '500', whiteSpace: 'nowrap' }}
                                            >
                                              {$t(v.c?.who)}
                                            </td>
                                            <td data-slot="table-cell" style={{ color: 'var(--primary)' }}>
                                              {$t(v.c?.prog)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                textAlign: 'right',
                                                fontVariantNumeric: 'tabular-nums',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {$t(v.c?.avail)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                            >
                                              {$t(v.c?.hold)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={$css(
                                                `text-align:right;font-variant-numeric:tabular-nums;color:${v.c?.expFg ?? ''}`,
                                              )}
                                            >
                                              {$t(v.c?.exp)}
                                            </td>
                                            <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                              {$t(v.c?.last)}
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                  {v.tb_vcu?.pg?.show ? (
                                    <>
                                      <div
                                        data-slot="data-table-footer"
                                        style={{
                                          display: 'flex',
                                          flexWrap: 'wrap',
                                          alignItems: 'center',
                                          gap: '12px',
                                          padding: '10px 16px',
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
                                          {$t(v.tb_vcu?.pg?.range)}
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
                                                onClick={v.tb_vcu?.pg?.prev}
                                                disabled={v.tb_vcu?.pg?.prevDis}
                                                aria-label="Go to previous page"
                                                style={$css(
                                                  `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcu?.pg?.prevOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P1)}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-left" />
                                                <span>{'Previous'}</span>
                                              </button>
                                            </li>
                                            {$for(v, v.tb_vcu?.pg?.items, 'it', (v) => (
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
                                                        className={$cx(undefined, P1)}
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
                                                onClick={v.tb_vcu?.pg?.next}
                                                disabled={v.tb_vcu?.pg?.nextDis}
                                                aria-label="Go to next page"
                                                style={$css(
                                                  `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcu?.pg?.nextOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P1)}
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
                              </section>{' '}
                            </>
                          ) : null}{' '}
                          {v.dt?.tx ? (
                            <>
                              <section
                                aria-label="Transactions"
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '16px',
                                  padding: '24px 28px',
                                  borderRadius: '28px',
                                  background: 'var(--glass-bg, var(--card))',
                                  WebkitBackdropFilter: 'var(--glass-blur)',
                                  backdropFilter: 'var(--glass-blur)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <h2
                                  style={{
                                    margin: '0',
                                    fontSize: '20px',
                                    lineHeight: '28px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Transactions'}
                                </h2>{' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    gap: '10px 12px',
                                    marginBottom: '12px',
                                  }}
                                >
                                  {v.tb_vtx?.hasF ? (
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
                                          value={$val(v.tb_vtx?.f)}
                                          onChange={v.tb_vtx?.setF}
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
                                          {$for(v, v.tb_vtx?.opts, 'o', (v) => (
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
                                      value={$val(v.tb_vtx?.q)}
                                      onChange={v.tb_vtx?.setQ}
                                      placeholder="Search transactions"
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
                                    overflowX: 'auto',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    background: 'var(--background)',
                                  }}
                                >
                                  <table data-slot="table" style={{ width: '100%', minWidth: '820px' }}>
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th data-slot="table-head">{'Transaction'}</th>
                                        <th data-slot="table-head">{'Customer'}</th>
                                        <th data-slot="table-head">{'Operation'}</th>
                                        <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                          {'Amount'}
                                        </th>
                                        <th data-slot="table-head">{'Source'}</th>
                                        <th data-slot="table-head">{'Execution · correlation'}</th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {v.d?.noTx ? (
                                        <>
                                          <tr data-slot="table-row">
                                            <td
                                              data-slot="table-cell"
                                              colspan="6"
                                              style={{ color: 'var(--muted-foreground)' }}
                                            >
                                              {'No transaction yet.'}
                                            </td>
                                          </tr>
                                        </>
                                      ) : null}{' '}
                                      {$for(v, v.d?.tx, 'x', (v) => (
                                        <>
                                          <tr data-slot="table-row">
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '13px',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {$t(v.x?.id)}
                                            </td>
                                            <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                              {$t(v.x?.who)}
                                            </td>
                                            <td data-slot="table-cell">
                                              <span
                                                style={$css(
                                                  `display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;font-family:var(--font-mono);font-size:11px;font-weight:500;background:${v.x?.tone?.bg ?? ''};color:${v.x?.tone?.fg ?? ''};border:1px solid ${v.x?.tone?.bd ?? ''}`,
                                                )}
                                              >
                                                {$t(v.x?.op)}
                                              </span>
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                textAlign: 'right',
                                                fontVariantNumeric: 'tabular-nums',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {$t(v.x?.amt)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                                            >
                                              {$t(v.x?.src)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '12px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.x?.corr)}
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                  {v.tb_vtx?.pg?.show ? (
                                    <>
                                      <div
                                        data-slot="data-table-footer"
                                        style={{
                                          display: 'flex',
                                          flexWrap: 'wrap',
                                          alignItems: 'center',
                                          gap: '12px',
                                          padding: '10px 16px',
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
                                          {$t(v.tb_vtx?.pg?.range)}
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
                                                onClick={v.tb_vtx?.pg?.prev}
                                                disabled={v.tb_vtx?.pg?.prevDis}
                                                aria-label="Go to previous page"
                                                style={$css(
                                                  `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vtx?.pg?.prevOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P1)}
                                              >
                                                <Ext $c={DS.Icon} name="chevron-left" />
                                                <span>{'Previous'}</span>
                                              </button>
                                            </li>
                                            {$for(v, v.tb_vtx?.pg?.items, 'it', (v) => (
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
                                                        className={$cx(undefined, P1)}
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
                                                onClick={v.tb_vtx?.pg?.next}
                                                disabled={v.tb_vtx?.pg?.nextDis}
                                                aria-label="Go to next page"
                                                style={$css(
                                                  `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vtx?.pg?.nextOp ?? ''}`,
                                                )}
                                                className={$cx(undefined, P1)}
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
                              </section>{' '}
                            </>
                          ) : null}{' '}
                        </>
                      ) : null}{' '}
                    </section>{' '}
                  </>
                ) : null}{' '}
                {v.isCust ? (
                  <>
                    {' '}
                    <section
                      aria-label="Customers"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        padding: '24px 28px',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            flex: '1 1 280px',
                            minWidth: '0',
                          }}
                        >
                          <h2
                            style={{
                              margin: '0',
                              fontSize: '19px',
                              lineHeight: '26px',
                              fontWeight: '600',
                              letterSpacing: '-0.015em',
                            }}
                          >
                            {'Customers'}
                          </h2>
                          <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                            {'Balances and recent activity per program.'}
                          </span>
                        </div>
                      </div>{' '}
                      <span style={{ position: 'relative', display: 'flex', width: '100%' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            left: '16px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            display: 'flex',
                            color: 'var(--muted-foreground)',
                            pointerEvents: 'none',
                          }}
                        >
                          <Ext $c={DS.Icon} name="search" />
                        </span>
                        <input
                          data-slot="input"
                          type="search"
                          value={$val(v.cq)}
                          onChange={v.setCq}
                          placeholder="Search customer or program"
                          aria-label="Search customer or program"
                          style={{ width: '100%', height: '40px', borderRadius: '999px', padding: '0 16px 0 42px' }}
                        />
                      </span>{' '}
                      <div
                        data-slot="table-container"
                        style={{
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                        }}
                      >
                        <table data-slot="table" style={{ width: '100%', minWidth: '1060px' }}>
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head" style={{ width: '150px' }}>
                                {'Customer'}
                              </th>
                              <th data-slot="table-head" style={{ width: '240px' }}>
                                {'Value proposition'}
                              </th>
                              <th
                                data-slot="table-head"
                                style={{ textAlign: 'right', width: '200px', minWidth: '200px', maxWidth: '200px' }}
                              >
                                {'Available'}
                              </th>
                              <th data-slot="table-head" style={{ textAlign: 'right', width: '90px' }}>
                                {'On hold'}
                              </th>
                              <th
                                data-slot="table-head"
                                style={{ textAlign: 'right', width: '170px', whiteSpace: 'normal' }}
                              >
                                {'Expiring in 30 days'}
                              </th>
                              <th data-slot="table-head" style={{ width: '210px', whiteSpace: 'normal' }}>
                                {'Last activity'}
                              </th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {' '}
                            {v.noCustRows ? (
                              <>
                                <tr data-slot="table-row">
                                  <td data-slot="table-cell" colspan="6" style={{ color: 'var(--muted-foreground)' }}>
                                    {'No customer matches.'}
                                  </td>
                                </tr>
                              </>
                            ) : null}{' '}
                            {$for(v, v.custGroups, 'g', (v) => (
                              <>
                                <tr
                                  data-slot="table-row"
                                  onClick={v.g?.open}
                                  style={{ cursor: 'pointer' }}
                                  title="View customer wallets"
                                >
                                  <td data-slot="table-cell" style={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '2px',
                                        minHeight: '24px',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      <span style={{ fontWeight: '500' }}>{$t(v.g?.who)}</span>
                                      {v.g?.multi ? (
                                        <>
                                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                            {$t(v.g?.countText)}
                                          </span>
                                        </>
                                      ) : null}
                                    </div>
                                  </td>
                                  <td data-slot="table-cell" style={{ verticalAlign: 'top', whiteSpace: 'normal' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                      {$for(v, v.g?.shown, 'c', (v) => (
                                        <>
                                          <span style={{ display: 'flex', alignItems: 'center', minHeight: '24px' }}>
                                            <button
                                              type="button"
                                              onClick={v.c?.openVp}
                                              style={{
                                                padding: '0',
                                                border: 'none',
                                                background: 'none',
                                                cursor: 'pointer',
                                                color: 'var(--primary)',
                                                font: 'inherit',
                                                textAlign: 'left',
                                              }}
                                            >
                                              {$t(v.c?.prog)}
                                            </button>
                                          </span>
                                        </>
                                      ))}
                                      {v.g?.hasMore ? (
                                        <>
                                          <button
                                            type="button"
                                            onClick={v.g?.toggle}
                                            aria-expanded={v.g?.exp}
                                            style={{
                                              alignSelf: 'flex-start',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '4px',
                                              height: '24px',
                                              padding: '0 10px',
                                              border: '1px solid var(--border)',
                                              borderRadius: '999px',
                                              background: 'var(--card)',
                                              cursor: 'pointer',
                                              font: 'inherit',
                                              fontSize: '12px',
                                              fontWeight: '500',
                                              color: 'var(--muted-foreground)',
                                            }}
                                          >
                                            {$t(v.g?.moreText)}
                                          </button>
                                        </>
                                      ) : null}
                                    </div>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      verticalAlign: 'top',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                      whiteSpace: 'nowrap',
                                      width: '200px',
                                      minWidth: '200px',
                                      maxWidth: '200px',
                                    }}
                                  >
                                    <div
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      {$for(v, v.g?.shown, 'c', (v) => (
                                        <>
                                          <span
                                            title={v.c?.avail}
                                            style={{
                                              display: 'block',
                                              minHeight: '24px',
                                              lineHeight: '24px',
                                              overflow: 'hidden',
                                              textOverflow: 'ellipsis',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {$t(v.c?.avail)}
                                          </span>
                                        </>
                                      ))}
                                    </div>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      verticalAlign: 'top',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                      {$for(v, v.g?.shown, 'c', (v) => (
                                        <>
                                          <span
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              minHeight: '24px',
                                              justifyContent: 'flex-end',
                                            }}
                                          >
                                            {$t(v.c?.hold)}
                                          </span>
                                        </>
                                      ))}
                                    </div>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      verticalAlign: 'top',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                      {$for(v, v.g?.shown, 'c', (v) => (
                                        <>
                                          <span
                                            style={$css(
                                              `display:flex;align-items:center;min-height:24px;justify-content:flex-end;color:${v.c?.expFg ?? ''}`,
                                            )}
                                          >
                                            {$t(v.c?.exp)}
                                          </span>
                                        </>
                                      ))}
                                    </div>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      verticalAlign: 'top',
                                      color: 'var(--muted-foreground)',
                                      whiteSpace: 'normal',
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        minHeight: '24px',
                                        overflowWrap: 'anywhere',
                                      }}
                                    >
                                      {$t(v.g?.last)}
                                    </span>
                                  </td>
                                </tr>
                              </>
                            ))}{' '}
                          </tbody>
                        </table>
                        {v.tb_vcg?.pg?.show ? (
                          <>
                            <div
                              data-slot="data-table-footer"
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '10px 16px',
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
                                {$t(v.tb_vcg?.pg?.range)}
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
                                      onClick={v.tb_vcg?.pg?.prev}
                                      disabled={v.tb_vcg?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcg?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_vcg?.pg?.items, 'it', (v) => (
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
                                              className={$cx(undefined, P1)}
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
                                      onClick={v.tb_vcg?.pg?.next}
                                      disabled={v.tb_vcg?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcg?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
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
                    </section>{' '}
                  </>
                ) : null}{' '}
                {v.isAct ? (
                  <>
                    {' '}
                    <section
                      aria-label="Activity"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        padding: '24px 28px',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            flex: '1 1 280px',
                            minWidth: '0',
                          }}
                        >
                          <h2
                            style={{
                              margin: '0',
                              fontSize: '19px',
                              lineHeight: '26px',
                              fontWeight: '600',
                              letterSpacing: '-0.015em',
                            }}
                          >
                            {'Value transactions'}
                          </h2>
                          <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                            {'Every credit, reserve, commit, reversal and expiry across programs.'}
                          </span>
                        </div>
                        <span style={{ position: 'relative', display: 'flex', flex: '0 1 300px', minWidth: '200px' }}>
                          <select
                            data-slot="input"
                            aria-label="Program"
                            value={$val(v.ap)}
                            onChange={v.setAp}
                            style={{
                              width: '100%',
                              height: '40px',
                              borderRadius: '999px',
                              padding: '0 40px 0 16px',
                              appearance: 'none',
                              WebkitAppearance: 'none',
                              cursor: 'pointer',
                            }}
                          >
                            {$for(v, v.apOpts, 'o', (v) => (
                              <>
                                <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                              </>
                            ))}
                          </select>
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
                            value={$val(v.tb_act?.q)}
                            onChange={v.tb_act?.setQ}
                            placeholder="Transaction, customer or operation"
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
                        data-slot="table-container"
                        style={{
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                        }}
                      >
                        <table data-slot="table" style={{ width: '100%', minWidth: '1060px' }}>
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head" style={{ width: '100px', whiteSpace: 'normal' }}>
                                {'Transaction'}
                              </th>
                              <th data-slot="table-head" style={{ width: '140px', whiteSpace: 'normal' }}>
                                {'Customer'}
                              </th>
                              <th data-slot="table-head" style={{ width: '210px', whiteSpace: 'normal' }}>
                                {'Program'}
                              </th>
                              <th data-slot="table-head" style={{ width: '120px', whiteSpace: 'normal' }}>
                                {'Operation'}
                              </th>
                              <th
                                data-slot="table-head"
                                style={{ textAlign: 'right', width: '170px', whiteSpace: 'normal' }}
                              >
                                {'Amount'}
                              </th>
                              <th data-slot="table-head" style={{ width: '160px', whiteSpace: 'normal' }}>
                                {'Source'}
                              </th>
                              <th data-slot="table-head" style={{ width: '160px', whiteSpace: 'normal' }}>
                                {'Execution · correlation'}
                              </th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {' '}
                            {$for(v, v.actRows, 'x', (v) => (
                              <>
                                <tr data-slot="table-row">
                                  <td
                                    data-slot="table-cell"
                                    style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', whiteSpace: 'nowrap' }}
                                  >
                                    {$t(v.x?.id)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                    {$t(v.x?.who)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
                                    {$t(v.x?.prog)}
                                  </td>
                                  <td data-slot="table-cell">
                                    <span
                                      style={$css(
                                        `display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:999px;font-family:var(--font-mono);font-size:11px;font-weight:500;background:${v.x?.tone?.bg ?? ''};color:${v.x?.tone?.fg ?? ''};border:1px solid ${v.x?.tone?.bd ?? ''}`,
                                      )}
                                    >
                                      {$t(v.x?.op)}
                                    </span>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                      whiteSpace: 'normal',
                                      overflowWrap: 'anywhere',
                                    }}
                                  >
                                    {$t(v.x?.amt)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '12px',
                                      whiteSpace: 'normal',
                                      overflowWrap: 'anywhere',
                                    }}
                                  >
                                    {$t(v.x?.src)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '12px',
                                      color: 'var(--muted-foreground)',
                                      whiteSpace: 'normal',
                                      overflowWrap: 'anywhere',
                                    }}
                                  >
                                    {$t(v.x?.corr)}
                                  </td>
                                </tr>
                              </>
                            ))}{' '}
                          </tbody>
                        </table>
                        {v.tb_act?.pg?.show ? (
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
                                {$t(v.tb_act?.pg?.range)}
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
                                      onClick={v.tb_act?.pg?.prev}
                                      disabled={v.tb_act?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_act?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_act?.pg?.items, 'it', (v) => (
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
                                              className={$cx(undefined, P1)}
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
                                      onClick={v.tb_act?.pg?.next}
                                      disabled={v.tb_act?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_act?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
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
                        {v.tb_act?.empty ? (
                          <>
                            <div
                              style={{
                                padding: '28px 16px',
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
                    </section>{' '}
                  </>
                ) : null}{' '}
                {v.isMon ? (
                  <>
                    {' '}
                    <section
                      aria-label="Audit log"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        padding: '24px 28px',
                        borderRadius: '28px',
                        background: 'var(--glass-bg, var(--card))',
                        WebkitBackdropFilter: 'var(--glass-blur)',
                        backdropFilter: 'var(--glass-blur)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            flex: '1 1 280px',
                            minWidth: '0',
                          }}
                        >
                          <h2
                            style={{
                              margin: '0',
                              fontSize: '19px',
                              lineHeight: '26px',
                              fontWeight: '600',
                              letterSpacing: '-0.015em',
                            }}
                          >
                            {'Audit log'}
                          </h2>
                          <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                            {
                              'Every configuration change in Customer Value: who, when, which value proposition, and what changed.'
                            }
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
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
                            value={$val(v.au?.f)}
                            onChange={v.au?.setF}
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
                            {$for(v, v.au?.opts, 'o', (v) => (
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
                            value={$val(v.au?.q)}
                            onChange={v.au?.setQ}
                            placeholder="Person, value proposition or change"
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
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                        }}
                      >
                        <table data-slot="table" style={{ width: '100%', minWidth: '1040px' }}>
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'When'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Person'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Action'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Applies to'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Detail'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Change'}
                              </th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {$for(v, v.au?.rows, 'x', (v) => (
                              <>
                                <tr data-slot="table-row" className={$cx(undefined, P3)}>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      color: 'var(--muted-foreground)',
                                      fontVariantNumeric: 'tabular-nums',
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    {$t(v.x?.at)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                      <span>{$t(v.x?.who)}</span>
                                      <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                        {$t(v.x?.role)}
                                      </span>
                                    </span>
                                  </td>
                                  <td data-slot="table-cell" style={{ fontWeight: '500', whiteSpace: 'nowrap' }}>
                                    {$t(v.x?.act)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                      <span>{$t(v.x?.vp)}</span>
                                      <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                        {$t(v.x?.area)}
                                      </span>
                                    </span>
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                    {$t(v.x?.what)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{ color: 'var(--muted-foreground)', whiteSpace: 'normal' }}
                                  >
                                    {$t(v.x?.diff)}
                                  </td>
                                </tr>
                              </>
                            ))}
                          </tbody>
                        </table>
                        {v.tb_vau?.pg?.show ? (
                          <>
                            <div
                              data-slot="data-table-footer"
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '10px 16px',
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
                                {$t(v.tb_vau?.pg?.range)}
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
                                      onClick={v.tb_vau?.pg?.prev}
                                      disabled={v.tb_vau?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vau?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_vau?.pg?.items, 'it', (v) => (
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
                                              className={$cx(undefined, P1)}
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
                                      onClick={v.tb_vau?.pg?.next}
                                      disabled={v.tb_vau?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vau?.pg?.nextOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P1)}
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
                      {v.au?.empty ? (
                        <>
                          <div
                            style={{
                              padding: '28px 24px',
                              textAlign: 'center',
                              fontSize: '14px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'Nothing matches this search or filter.'}
                          </div>
                        </>
                      ) : null}
                    </section>{' '}
                  </>
                ) : null}
                {v.cv?.open ? (
                  <>
                    <div
                      data-slot="sheet-overlay"
                      onClick={v.cv?.close}
                      style={{ position: 'fixed', inset: '0', zIndex: '60', background: 'rgba(0,0,0,.5)' }}
                    />
                    <aside
                      data-side="right"
                      data-slot="sheet-content"
                      data-ub-drawer="md"
                      role="dialog"
                      aria-modal="true"
                      aria-label={v.cv?.title}
                      style={{
                        position: 'fixed',
                        top: '12px',
                        right: '12px',
                        bottom: '12px',
                        zIndex: '61',
                        width: 'min(720px, calc(100vw - 24px))',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '28px',
                        background: 'var(--card)',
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
                        {' '}
                        <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {' '}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                fontSize: '22px',
                                lineHeight: '30px',
                                fontWeight: '600',
                                letterSpacing: '-0.02em',
                              }}
                            >
                              {$t(v.cv?.title)}
                            </span>
                            <span style={{ position: 'relative', display: 'flex' }}>
                              <button
                                type="button"
                                aria-label="About this step"
                                aria-describedby="cv-sub-tip"
                                onMouseEnter={v.subTipShow}
                                onMouseLeave={v.subTipHide}
                                onFocus={v.subTipShow}
                                onBlur={v.subTipHide}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: '24px',
                                  height: '24px',
                                  padding: '0',
                                  border: 'none',
                                  borderRadius: '999px',
                                  background: 'none',
                                  cursor: 'help',
                                  color: 'var(--muted-foreground)',
                                }}
                              >
                                <Ext $c={DS.Icon} name="info" />
                              </button>
                              {v.subTipOn ? (
                                <>
                                  <span
                                    id="cv-sub-tip"
                                    role="tooltip"
                                    style={{
                                      position: 'absolute',
                                      top: 'calc(100% + 6px)',
                                      left: '-8px',
                                      zIndex: '5',
                                      width: 'max-content',
                                      maxWidth: '340px',
                                      padding: '8px 12px',
                                      borderRadius: '10px',
                                      background: 'var(--foreground)',
                                      color: 'var(--background)',
                                      fontSize: '13px',
                                      lineHeight: '19px',
                                      fontWeight: '400',
                                      boxShadow: 'var(--shadow-md)',
                                      pointerEvents: 'none',
                                    }}
                                  >
                                    {$t(v.cv?.sub)}
                                  </span>
                                </>
                              ) : null}
                            </span>
                          </div>{' '}
                        </div>{' '}
                        <button
                          type="button"
                          data-slot="button"
                          data-variant="ghost"
                          aria-label="Close"
                          title="Close"
                          onClick={v.cv?.close}
                          style={{ width: '40px', height: '40px', padding: '0', flex: 'none', borderRadius: '999px' }}
                        >
                          <Ext $c={DS.Icon} name="x" />
                        </button>{' '}
                      </div>{' '}
                      <div
                        style={{
                          flex: '1',
                          minHeight: '0',
                          overflowY: 'auto',
                          padding: '24px 28px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '24px',
                        }}
                      >
                        {' '}
                        {v.cv?.isFund ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                                padding: '16px 18px',
                                borderRadius: '20px',
                                background: 'var(--muted)',
                              }}
                            >
                              <span style={{ fontSize: '13px', fontWeight: '600' }}>
                                {'Value proposition being funded'}
                              </span>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                  gap: '10px 16px',
                                }}
                              >
                                {$for(v, v.cv?.info, 'x', (v) => (
                                  <>
                                    <div
                                      style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                        {$t(v.x?.k)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '14px',
                                          lineHeight: '20px',
                                          fontWeight: '500',
                                          overflowWrap: 'anywhere',
                                        }}
                                      >
                                        {$t(v.x?.v)}
                                      </span>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : null}{' '}
                        {v.cv?.showSteps ? (
                          <>
                            <div
                              style={{
                                flex: 'none',
                                width: '100%',
                                overflowX: 'auto',
                                padding: '0',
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
                                {$for(v, v.cv?.steps, 's', (v) => (
                                  <>
                                    <li
                                      data-slot="stepper-item"
                                      data-state={v.s?.state}
                                      style={$css(
                                        `display:flex;align-items:center;gap:12px;min-width:0;flex:${v.s?.flex ?? ''}`,
                                      )}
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
                            </div>
                          </>
                        ) : null}{' '}
                        {v.cv?.s0 ? (
                          <>
                            {' '}
                            {v.cv?.pBasic ? (
                              <>
                                {' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                  <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                    {'Who keeps the balance?'}
                                  </span>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                                      gap: '12px',
                                    }}
                                  >
                                    {$for(v, v.cv?.keepers, 'o', (v) => (
                                      <>
                                        <button
                                          type="button"
                                          data-info-tip={v.o?.d}
                                          aria-pressed={v.o?.pressed}
                                          onClick={v.o?.pick}
                                          style={$css(
                                            `display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:20px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};text-align:left;cursor:pointer;color:var(--foreground);font:inherit`,
                                          )}
                                        >
                                          <span
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '8px',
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
                                              {v.o?.hasIcon ? (
                                                <>
                                                  <span
                                                    aria-hidden="true"
                                                    style={{ display: 'flex', flex: 'none', color: 'var(--primary)' }}
                                                  >
                                                    <Ext $c={DS.Icon} name={v.o?.icon} />
                                                  </span>
                                                </>
                                              ) : null}
                                              <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.o?.t)}</span>
                                            </span>
                                            <span
                                              aria-hidden="true"
                                              style={{
                                                display: 'flex',
                                                flex: 'none',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="info" />
                                            </span>
                                          </span>
                                        </button>
                                      </>
                                    ))}
                                  </div>
                                </div>{' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                  <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Type of value'}</span>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                                      gap: '8px',
                                    }}
                                  >
                                    {$for(v, v.cv?.types, 'o', (v) => (
                                      <>
                                        <button
                                          type="button"
                                          data-info-tip={v.o?.d}
                                          aria-pressed={v.o?.pressed}
                                          onClick={v.o?.pick}
                                          style={$css(
                                            `display:flex;flex-direction:column;gap:4px;padding:12px 10px;border-radius:20px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};text-align:left;cursor:pointer;color:var(--foreground);font:inherit`,
                                          )}
                                        >
                                          <span
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              justifyContent: 'space-between',
                                              gap: '4px',
                                            }}
                                          >
                                            <span
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                minWidth: '0',
                                              }}
                                            >
                                              {v.o?.hasIcon ? (
                                                <>
                                                  <span
                                                    aria-hidden="true"
                                                    style={{ display: 'flex', flex: 'none', color: 'var(--primary)' }}
                                                  >
                                                    <Ext $c={DS.Icon} name={v.o?.icon} />
                                                  </span>
                                                </>
                                              ) : null}
                                              <span
                                                style={{
                                                  fontSize: '13px',
                                                  lineHeight: '18px',
                                                  fontWeight: '600',
                                                  overflowWrap: 'anywhere',
                                                }}
                                              >
                                                {$t(v.o?.t)}
                                              </span>
                                            </span>
                                          </span>
                                        </button>
                                      </>
                                    ))}
                                  </div>
                                </div>{' '}
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                    gap: '16px',
                                  }}
                                >
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                      {'Value proposition name'}
                                      <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                        {'*'}
                                      </span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="text"
                                      required=""
                                      aria-required="true"
                                      value={$val(v.cv?.v?.name)}
                                      onChange={v.cv?.set?.name}
                                      placeholder="e.g. TCB Card Points"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                      {'Unit name'}
                                      <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                        {'*'}
                                      </span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="text"
                                      required=""
                                      aria-required="true"
                                      value={$val(v.cv?.v?.unit)}
                                      onChange={v.cv?.set?.unit}
                                      placeholder="e.g. TCB Point"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                </div>{' '}
                                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                  <span
                                    style={{
                                      display: 'flex',
                                      alignItems: 'baseline',
                                      gap: '6px',
                                      fontSize: '13px',
                                      fontWeight: '500',
                                    }}
                                  >
                                    {'Short description'}
                                  </span>
                                  <span style={{ position: 'relative', display: 'flex' }}>
                                    <textarea
                                      data-slot="textarea"
                                      rows="2"
                                      maxLength="160"
                                      value={$val(v.cv?.v?.desc)}
                                      onChange={v.cv?.set?.desc}
                                      placeholder="e.g. Earn points on card spend and use them on lifestyle rewards."
                                      style={{
                                        minHeight: '72px',
                                        width: '100%',
                                        borderRadius: '16px',
                                        padding: '10px 16px 26px',
                                        boxSizing: 'border-box',
                                        resize: 'vertical',
                                        font: 'inherit',
                                        fontSize: '14px',
                                      }}
                                    />
                                    <span
                                      aria-live="polite"
                                      style={{
                                        position: 'absolute',
                                        right: '14px',
                                        bottom: '8px',
                                        fontSize: '12px',
                                        color: 'var(--muted-foreground)',
                                        fontVariantNumeric: 'tabular-nums',
                                        pointerEvents: 'none',
                                      }}
                                    >
                                      {$t(v.cv?.descCount)}
                                    </span>
                                  </span>
                                </label>{' '}
                              </>
                            ) : null}{' '}
                            {v.cv?.pRate ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Exchange rate'}</span>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                      gap: '16px',
                                    }}
                                  >
                                    {' '}
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '13px', fontWeight: '500' }}>{$t(v.cv?.rateLbl)}</span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <input
                                          data-slot="input"
                                          inputMode="numeric"
                                          value={$val(v.cv?.v?.rate)}
                                          onChange={v.cv?.set?.rate}
                                          placeholder="e.g. 1000"
                                          style={{
                                            width: '100%',
                                            boxSizing: 'border-box',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 52px 0 16px',
                                            fontVariantNumeric: 'tabular-nums',
                                          }}
                                        />
                                        <span
                                          style={{
                                            position: 'absolute',
                                            right: '16px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '13px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {'VND'}
                                        </span>
                                      </span>
                                    </label>{' '}
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Rounding'}</span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <select
                                          data-slot="input"
                                          value={$val(v.cv?.v?.rnd)}
                                          onChange={v.cv?.set?.rnd}
                                          style={{
                                            width: '100%',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 40px 0 16px',
                                            boxSizing: 'border-box',
                                            appearance: 'none',
                                            WebkitAppearance: 'none',
                                            background: 'var(--card)',
                                            color: 'var(--foreground)',
                                          }}
                                        >
                                          <option value="Round up">{'Round up'}</option>
                                          <option value="Round down">{'Round down'}</option>
                                          <option value="Round half">{'Round half'}</option>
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
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                        {'Effective start date'}
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="date"
                                        value={$val(v.cv?.v?.rfrom)}
                                        onChange={v.cv?.set?.rfrom}
                                        style={{
                                          width: '100%',
                                          boxSizing: 'border-box',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 16px',
                                        }}
                                      />
                                    </label>{' '}
                                  </div>
                                </div>
                              </>
                            ) : null}{' '}
                            {v.cv?.showX ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Test connection'}</span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                    >
                                      {
                                        'Choose the connection to the external system that keeps the balance, check its settings and run a test before you continue.'
                                      }
                                    </span>
                                  </div>{' '}
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <span
                                      id="cv-xc"
                                      style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                    >
                                      {'Connection'}
                                      <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                        {'*'}
                                      </span>
                                    </span>
                                    <div
                                      role="radiogroup"
                                      aria-labelledby="cv-xc"
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                                        gap: '12px',
                                      }}
                                    >
                                      {$for(v, v.cv?.xconns, 'o', (v) => (
                                        <>
                                          <button
                                            type="button"
                                            role="radio"
                                            aria-checked={v.o?.pressed}
                                            onClick={v.o?.pick}
                                            style={$css(
                                              `display:flex;flex-direction:column;gap:6px;padding:14px 16px;border-radius:20px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};text-align:left;cursor:pointer;color:var(--foreground);font:inherit`,
                                            )}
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
                                                aria-hidden="true"
                                                style={{ display: 'flex', flex: 'none', color: 'var(--primary)' }}
                                              >
                                                <Ext $c={DS.Icon} name={v.o?.icon} />
                                              </span>
                                              <span
                                                style={{
                                                  fontSize: '14px',
                                                  fontWeight: '600',
                                                  flex: '1',
                                                  minWidth: '0',
                                                }}
                                              >
                                                {$t(v.o?.t)}
                                              </span>
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                lineHeight: '17px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.o?.d)}
                                            </span>
                                          </button>
                                        </>
                                      ))}
                                    </div>
                                  </div>{' '}
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                                      gap: '16px',
                                    }}
                                  >
                                    {' '}
                                    <label
                                      style={{
                                        gridColumn: '1 / -1',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                        minWidth: '0',
                                      }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Connector'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <select
                                          data-slot="input"
                                          aria-label="Connector"
                                          value={$val(v.cv?.v?.xconnector)}
                                          onChange={v.cv?.xSet?.xconnector}
                                          style={{
                                            width: '100%',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 40px 0 16px',
                                            boxSizing: 'border-box',
                                            appearance: 'none',
                                            WebkitAppearance: 'none',
                                            background: 'var(--card)',
                                            color: 'var(--foreground)',
                                          }}
                                        >
                                          {$for(v, v.cv?.xConnectorOpts, 'o', (v) => (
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
                                        gridColumn: '1 / -1',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '6px',
                                        minWidth: '0',
                                      }}
                                    >
                                      <span
                                        id="cv-xenv"
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Environment'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <div
                                        role="radiogroup"
                                        aria-labelledby="cv-xenv"
                                        style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                                      >
                                        {$for(v, v.cv?.xenvs, 'o', (v) => (
                                          <>
                                            <button
                                              type="button"
                                              role="radio"
                                              aria-checked={v.o?.pressed}
                                              onClick={v.o?.pick}
                                              style={$css(
                                                `height:40px;padding:0 18px;border-radius:999px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};cursor:pointer;color:var(--foreground);font:inherit;font-size:14px;font-weight:500`,
                                              )}
                                            >
                                              {$t(v.o?.l)}
                                            </button>
                                          </>
                                        ))}
                                      </div>
                                    </div>{' '}
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Endpoint'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="url"
                                        value={$val(v.cv?.v?.xurl)}
                                        onChange={v.cv?.xSet?.xurl}
                                        aria-invalid={v.cv?.xe?.xurl?.inv}
                                        placeholder="e.g. https://api.yourbank.vn/loyalty/v2"
                                        style={{
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 16px',
                                          boxSizing: 'border-box',
                                        }}
                                      />
                                      {v.cv?.xe?.xurl?.has ? (
                                        <>
                                          <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                            {$t(v.cv?.xe?.xurl?.text)}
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
                                        {'Authentication'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <select
                                          data-slot="input"
                                          aria-label="Authentication"
                                          value={$val(v.cv?.v?.xauth)}
                                          onChange={v.cv?.xSet?.xauth}
                                          style={{
                                            width: '100%',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 40px 0 16px',
                                            boxSizing: 'border-box',
                                            appearance: 'none',
                                            WebkitAppearance: 'none',
                                            background: 'var(--card)',
                                            color: 'var(--foreground)',
                                          }}
                                        >
                                          {$for(v, v.cv?.xAuthOpts, 'o', (v) => (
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
                                    <label
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}
                                      >
                                        {'Credential'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="text"
                                        value={$val(v.cv?.v?.xcred)}
                                        onChange={v.cv?.xSet?.xcred}
                                        aria-invalid={v.cv?.xe?.xcred?.inv}
                                        placeholder="e.g. vault://conn-tcb-loyalty-prod"
                                        style={{
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 16px',
                                          boxSizing: 'border-box',
                                          fontFamily: 'var(--font-mono)',
                                          fontSize: '13px',
                                        }}
                                      />
                                      {v.cv?.xe?.xcred?.has ? (
                                        <>
                                          <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                            {$t(v.cv?.xe?.xcred?.text)}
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
                                        {'Timeout'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <input
                                          data-slot="input"
                                          inputMode="numeric"
                                          value={$val(v.cv?.v?.xtimeout)}
                                          onChange={v.cv?.xSet?.xtimeout}
                                          aria-invalid={v.cv?.xe?.xtimeout?.inv}
                                          placeholder="3000"
                                          style={{
                                            width: '100%',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 16px',
                                            boxSizing: 'border-box',
                                            paddingRight: '48px',
                                            fontVariantNumeric: 'tabular-nums',
                                          }}
                                        />
                                        <span
                                          style={{
                                            position: 'absolute',
                                            right: '16px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '13px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {'ms'}
                                        </span>
                                      </span>
                                      {v.cv?.xe?.xtimeout?.has ? (
                                        <>
                                          <span role="alert" style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                            {$t(v.cv?.xe?.xtimeout?.text)}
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
                                        {'Retry / reconnect'}
                                        <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                          {'*'}
                                        </span>
                                      </span>
                                      <span style={{ position: 'relative', display: 'flex' }}>
                                        <select
                                          data-slot="input"
                                          aria-label="Retry / reconnect"
                                          value={$val(v.cv?.v?.xretry)}
                                          onChange={v.cv?.xSet?.xretry}
                                          style={{
                                            width: '100%',
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 40px 0 16px',
                                            boxSizing: 'border-box',
                                            appearance: 'none',
                                            WebkitAppearance: 'none',
                                            background: 'var(--card)',
                                            color: 'var(--foreground)',
                                          }}
                                        >
                                          {$for(v, v.cv?.xRetryOpts, 'o', (v) => (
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
                                      style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                        {'Last successful test'}
                                      </span>
                                      <span
                                        style={$css(
                                          `display:flex;align-items:center;height:40px;padding:0 16px;border-radius:999px;box-sizing:border-box;background:var(--muted);color:${v.cv?.xLastFg ?? ''};font-size:14px;font-variant-numeric:tabular-nums`,
                                        )}
                                      >
                                        {$t(v.cv?.xLast)}
                                      </span>
                                    </div>{' '}
                                  </div>{' '}
                                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                                    <button
                                      type="button"
                                      data-slot="button"
                                      data-variant="secondary"
                                      disabled={v.cv?.xRunDisabled}
                                      onClick={v.cv?.xRun}
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 18px',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        marginLeft: 'auto',
                                        flex: '0 0 auto',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      <span aria-hidden="true" style={{ display: 'flex', flex: 'none' }}>
                                        <Ext $c={DS.Icon} name="shield" />
                                      </span>
                                      {$t(v.cv?.xRunLabel)}
                                    </button>
                                  </div>{' '}
                                  {v.cv?.xHas ? (
                                    <>
                                      <div
                                        role="status"
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          borderRadius: '16px',
                                          border: '1px solid var(--border)',
                                          background: 'var(--card)',
                                          overflow: 'hidden',
                                        }}
                                      >
                                        {' '}
                                        <div
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            gap: '10px 14px',
                                            padding: '14px 16px',
                                            borderBottom: '1px solid var(--border)',
                                          }}
                                        >
                                          <span
                                            aria-hidden="true"
                                            style={{ display: 'flex', flex: 'none', color: 'var(--status-success-fg)' }}
                                          >
                                            <Ext $c={DS.Icon} name="link" />
                                          </span>
                                          <div
                                            style={{
                                              flex: '1 1 220px',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                            }}
                                          >
                                            <span style={{ fontSize: '15px', fontWeight: '600' }}>
                                              {$t(v.cv?.xConnName)}
                                            </span>
                                            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                              <>
                                                {'Connection · '}
                                                {$t(v.cv?.xConnSub)}
                                              </>
                                            </span>
                                          </div>
                                          <span
                                            style={{
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: '6px',
                                              height: '24px',
                                              padding: '0 10px',
                                              borderRadius: '999px',
                                              fontSize: '12px',
                                              fontWeight: '600',
                                              background: 'var(--status-success-bg)',
                                              color: 'var(--status-success-fg)',
                                              border: '1px solid var(--status-success-border)',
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
                                            {'Active'}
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
                                              fontWeight: '600',
                                              background: 'var(--status-success-bg)',
                                              color: 'var(--status-success-fg)',
                                              border: '1px solid var(--status-success-border)',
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
                                            <>
                                              {'Healthy · '}
                                              {$t(v.cv?.xMs)}
                                              {' ms'}
                                            </>
                                          </span>
                                        </div>{' '}
                                        <div
                                          style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                          }}
                                        >
                                          {$for(v, v.cv?.xRows, 'r', (v) => (
                                            <>
                                              <div
                                                style={{
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  gap: '2px',
                                                  minWidth: '0',
                                                  padding: '12px 16px',
                                                  borderRight: '1px solid var(--border)',
                                                  borderBottom: '1px solid var(--border)',
                                                  margin: '0 -1px -1px 0',
                                                }}
                                              >
                                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                                  {$t(v.r?.k)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontSize: '14px',
                                                    fontWeight: '500',
                                                    overflowWrap: 'anywhere',
                                                  }}
                                                >
                                                  {$t(v.r?.v)}
                                                </span>
                                              </div>
                                            </>
                                          ))}
                                        </div>{' '}
                                      </div>
                                    </>
                                  ) : null}{' '}
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s1 ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                                  gap: '12px',
                                }}
                              >
                                {$for(v, v.cv?.methods, 'o', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      data-info-tip={v.o?.d}
                                      aria-pressed={v.o?.pressed}
                                      onClick={v.o?.pick}
                                      style={$css(
                                        `display:flex;flex-direction:column;gap:4px;padding:16px 18px;border-radius:20px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};text-align:left;cursor:pointer;color:var(--foreground);font:inherit`,
                                      )}
                                    >
                                      <span
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'space-between',
                                          gap: '8px',
                                        }}
                                      >
                                        <span
                                          style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}
                                        >
                                          {v.o?.hasIcon ? (
                                            <>
                                              <span
                                                aria-hidden="true"
                                                style={{ display: 'flex', flex: 'none', color: 'var(--primary)' }}
                                              >
                                                <Ext $c={DS.Icon} name={v.o?.icon} />
                                              </span>
                                            </>
                                          ) : null}
                                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{$t(v.o?.t)}</span>
                                        </span>
                                        <span
                                          aria-hidden="true"
                                          style={{ display: 'flex', flex: 'none', color: 'var(--muted-foreground)' }}
                                        >
                                          <Ext $c={DS.Icon} name="info" />
                                        </span>
                                      </span>
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                            {v.cv?.isMonthly ? (
                              <>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                                    gap: '16px',
                                  }}
                                >
                                  <label
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '6px',
                                      minWidth: '0',
                                      gridColumn: '1 / -1',
                                    }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Amount per month'}</span>
                                    <input
                                      data-slot="input"
                                      type="number"
                                      value={$val(v.cv?.v?.amount)}
                                      onChange={v.cv?.set?.amount}
                                      placeholder="500"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                </div>
                              </>
                            ) : null}{' '}
                            {v.cv?.isTxn ? (
                              <>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                    gap: '16px',
                                  }}
                                >
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Earn'}</span>
                                    <input
                                      data-slot="input"
                                      type="number"
                                      value={$val(v.cv?.v?.earn)}
                                      onChange={v.cv?.set?.earn}
                                      placeholder="1"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'per VND spent'}</span>
                                    <input
                                      data-slot="input"
                                      type="number"
                                      value={$val(v.cv?.v?.per)}
                                      onChange={v.cv?.set?.per}
                                      placeholder="1000"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Qualifying category'}</span>
                                    <span style={{ position: 'relative', display: 'flex' }}>
                                      <select
                                        data-slot="input"
                                        value={$val(v.cv?.v?.cat)}
                                        onChange={v.cv?.set?.cat}
                                        style={{
                                          width: '100%',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 40px 0 16px',
                                          boxSizing: 'border-box',
                                          appearance: 'none',
                                          WebkitAppearance: 'none',
                                          background: 'var(--card)',
                                          color: 'var(--foreground)',
                                        }}
                                      >
                                        <option value="Any">{'Any'}</option>
                                        <option value="Dining">{'Dining'}</option>
                                        <option value="Travel">{'Travel'}</option>
                                        <option value="Shopping">{'Shopping'}</option>
                                        <option value="Online">{'Online'}</option>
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
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Minimum spend'}</span>
                                    <input
                                      data-slot="input"
                                      type="number"
                                      value={$val(v.cv?.v?.min)}
                                      onChange={v.cv?.set?.min}
                                      placeholder="0"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </label>
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s2 ? (
                          <>
                            {' '}
                            <div
                              style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '16px' }}
                            >
                              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                  {'Funding source'}
                                  <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                    {'*'}
                                  </span>
                                </span>
                                <span style={{ position: 'relative', display: 'flex' }}>
                                  <select
                                    data-slot="input"
                                    value={$val(v.cv?.v?.src)}
                                    onChange={v.cv?.set?.src}
                                    style={{
                                      width: '100%',
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 40px 0 16px',
                                      boxSizing: 'border-box',
                                      appearance: 'none',
                                      WebkitAppearance: 'none',
                                      background: 'var(--card)',
                                      color: 'var(--foreground)',
                                    }}
                                  >
                                    <option value="TCB Loyalty Budget · TCB-LOY-01">
                                      {'TCB Loyalty Budget · TCB-LOY-01'}
                                    </option>
                                    <option value="TCB Premium Budget · TCB-PRE-01">
                                      {'TCB Premium Budget · TCB-PRE-01'}
                                    </option>
                                    <option value="TCB Marketing Budget · TCB-MKT-02">
                                      {'TCB Marketing Budget · TCB-MKT-02'}
                                    </option>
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
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.cv?.srcAvail)}
                                </span>
                              </label>{' '}
                              <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                                <span
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '2px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                  }}
                                >
                                  {$t(v.cv?.vpuLbl)}
                                  <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                    {'*'}
                                  </span>
                                  <span
                                    role="img"
                                    tabindex="0"
                                    aria-label={v.cv?.rateNote}
                                    title={v.cv?.rateNote}
                                    style={{
                                      flex: 'none',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      width: '20px',
                                      height: '20px',
                                      marginLeft: '4px',
                                      borderRadius: '999px',
                                      color: 'var(--muted-foreground)',
                                      cursor: 'help',
                                    }}
                                    className={$cx(undefined, P4)}
                                  >
                                    <Ext $c={DS.Icon} name="info" />
                                  </span>
                                </span>
                                <span style={{ position: 'relative', display: 'flex' }}>
                                  <input
                                    data-slot="input"
                                    inputMode="numeric"
                                    value={$val(v.cv?.v?.rate)}
                                    onChange={v.cv?.set?.rate}
                                    placeholder="e.g. 1000"
                                    style={{
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 16px',
                                      boxSizing: 'border-box',
                                      width: '100%',
                                      paddingRight: '52px',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  />
                                  <span
                                    style={{
                                      position: 'absolute',
                                      right: '16px',
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    {'VND'}
                                  </span>
                                </span>
                              </label>
                            </div>{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s3 ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                {'When does funded value expire?'}
                              </span>
                              <div
                                style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '10px' }}
                              >
                                {$for(v, v.cv?.exps, 'o', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      aria-pressed={v.o?.pressed}
                                      onClick={v.o?.pick}
                                      style={$css(
                                        `display:flex;flex-direction:column;gap:4px;padding:14px 16px;border-radius:20px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};text-align:left;cursor:pointer;color:var(--foreground);font:inherit;min-width:0`,
                                      )}
                                    >
                                      <span
                                        style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}
                                      >
                                        {v.o?.hasIcon ? (
                                          <>
                                            <span
                                              aria-hidden="true"
                                              style={{ display: 'flex', flex: 'none', color: 'var(--primary)' }}
                                            >
                                              <Ext $c={DS.Icon} name={v.o?.icon} />
                                            </span>
                                          </>
                                        ) : null}
                                        <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.o?.t)}</span>
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '13px',
                                          lineHeight: '18px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.o?.d)}
                                      </span>
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                            {v.cv?.isN ? (
                              <>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                                    gap: '16px',
                                  }}
                                >
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                      {'Expires after'}
                                      <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                        {'*'}
                                      </span>
                                    </span>
                                    <input
                                      data-slot="input"
                                      type="number"
                                      min="1"
                                      value={$val(v.cv?.v?.months)}
                                      onChange={v.cv?.set?.months}
                                      placeholder="12"
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                        width: '100%',
                                      }}
                                    />
                                  </label>
                                  <label
                                    style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                  >
                                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{'Time'}</span>
                                    <span style={{ position: 'relative', display: 'flex' }}>
                                      <select
                                        data-slot="input"
                                        value={$val(v.cv?.v?.punit)}
                                        onChange={v.cv?.set?.punit}
                                        style={{
                                          width: '100%',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 40px 0 16px',
                                          boxSizing: 'border-box',
                                          appearance: 'none',
                                          WebkitAppearance: 'none',
                                          background: 'var(--card)',
                                          color: 'var(--foreground)',
                                        }}
                                      >
                                        <option value="months">{'Months from funding date'}</option>
                                        <option value="days">{'Days from funding date'}</option>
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
                              </>
                            ) : null}{' '}
                            {v.cv?.isDate ? (
                              <>
                                <label
                                  style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxWidth: '320px' }}
                                >
                                  <span style={{ display: 'flex', gap: '2px', fontSize: '13px', fontWeight: '500' }}>
                                    {'Expiry date'}
                                    <span aria-hidden="true" style={{ color: 'var(--destructive)' }}>
                                      {'*'}
                                    </span>
                                  </span>
                                  <input
                                    data-slot="input"
                                    type="date"
                                    value={$val(v.cv?.v?.expDate)}
                                    onChange={v.cv?.set?.expDate}
                                    style={{
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 16px',
                                      boxSizing: 'border-box',
                                      width: '100%',
                                    }}
                                  />
                                </label>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s6 ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <div
                                data-variant="default"
                                data-slot="tabs-list"
                                role="tablist"
                                aria-label="Recipient selection method"
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
                                  gap: '2px',
                                  padding: '4px',
                                  borderRadius: '999px',
                                  border: '1px solid var(--border)',
                                  background: 'var(--card)',
                                }}
                              >
                                {$for(v, v.cv?.rcps, 'o', (v) => (
                                  <>
                                    <button
                                      data-slot="tabs-trigger"
                                      type="button"
                                      role="tab"
                                      aria-selected={v.o?.pressed}
                                      title={v.o?.d}
                                      onClick={v.o?.pick}
                                      style={$css(
                                        `display:flex;align-items:center;justify-content:center;gap:6px;min-width:0;height:36px;padding:0 10px;border:none;border-radius:999px;cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;background:${v.o?.tabBg ?? ''};color:${v.o?.tabFg ?? ''}`,
                                      )}
                                    >
                                      {$t(v.o?.t)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                            {v.cv?.rImport ? (
                              <>
                                {' '}
                                <Ext
                                  $c={DS.FileDropzone}
                                  {...(v.cv?.dz && typeof v.cv?.dz === 'object' ? v.cv?.dz : {})}
                                />{' '}
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="ghost"
                                  style={{
                                    alignSelf: 'flex-start',
                                    height: '36px',
                                    borderRadius: '999px',
                                    padding: '0 14px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="download" />
                                  {'Download template'}
                                </button>{' '}
                              </>
                            ) : null}{' '}
                            {v.cv?.rSmart ? (
                              <>
                                {' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  {$for(v, v.cv?.rules, 'r', (v) => (
                                    <>
                                      <div
                                        style={{
                                          display: 'grid',
                                          gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.2fr) 40px',
                                          gap: '8px',
                                          alignItems: 'center',
                                        }}
                                      >
                                        <span style={{ position: 'relative', display: 'flex' }}>
                                          <select
                                            data-slot="input"
                                            aria-label="Field"
                                            value={$val(v.r?.field)}
                                            onChange={v.r?.setField}
                                            style={{
                                              width: '100%',
                                              height: '40px',
                                              borderRadius: '999px',
                                              padding: '0 40px 0 16px',
                                              boxSizing: 'border-box',
                                              appearance: 'none',
                                              WebkitAppearance: 'none',
                                              background: 'var(--card)',
                                              color: 'var(--foreground)',
                                            }}
                                          >
                                            <option value="Tier">{'Tier'}</option>
                                            <option value="Total spend (90 days)">{'Total spend (90 days)'}</option>
                                            <option value="Last active">{'Last active'}</option>
                                            <option value="City">{'City'}</option>
                                            <option value="Card product">{'Card product'}</option>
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
                                        <span style={{ position: 'relative', display: 'flex' }}>
                                          <select
                                            data-slot="input"
                                            aria-label="Condition"
                                            value={$val(v.r?.op)}
                                            onChange={v.r?.setOp}
                                            style={{
                                              width: '100%',
                                              height: '40px',
                                              borderRadius: '999px',
                                              padding: '0 40px 0 16px',
                                              boxSizing: 'border-box',
                                              appearance: 'none',
                                              WebkitAppearance: 'none',
                                              background: 'var(--card)',
                                              color: 'var(--foreground)',
                                            }}
                                          >
                                            <option value="is">{'is'}</option>
                                            <option value="is not">{'is not'}</option>
                                            <option value="at least">{'at least'}</option>
                                            <option value="within">{'within'}</option>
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
                                        <input
                                          data-slot="input"
                                          aria-label="Value"
                                          value={$val(v.r?.val)}
                                          onChange={v.r?.setVal}
                                          placeholder="e.g. Gold"
                                          style={{
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 16px',
                                            boxSizing: 'border-box',
                                            width: '100%',
                                          }}
                                        />
                                        {v.r?.canRemove ? (
                                          <>
                                            <button
                                              type="button"
                                              aria-label="Remove rule"
                                              title="Remove rule"
                                              onClick={v.r?.remove}
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: '40px',
                                                height: '40px',
                                                padding: '0',
                                                borderRadius: '999px',
                                                border: '1px solid var(--border)',
                                                background: 'var(--card)',
                                                color: 'var(--muted-foreground)',
                                                cursor: 'pointer',
                                              }}
                                              className={$cx(undefined, P5)}
                                            >
                                              <span
                                                aria-hidden="true"
                                                style={{ display: 'flex', width: '16px', height: '16px' }}
                                              >
                                                <Ext $c={DS.Icon} name="x" />
                                              </span>
                                            </button>
                                          </>
                                        ) : null}
                                      </div>
                                    </>
                                  ))}
                                </div>{' '}
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="outline"
                                  data-cv-mut=""
                                  onClick={v.cv?.addRule}
                                  style={{
                                    alignSelf: 'flex-start',
                                    height: '36px',
                                    borderRadius: '999px',
                                    padding: '0 14px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="plus" />
                                  {'Add rule'}
                                </button>{' '}
                              </>
                            ) : null}{' '}
                            {v.cv?.rAi ? (
                              <>
                                {' '}
                                <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                  <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                    {'Describe who should receive this value'}
                                  </span>
                                  <textarea
                                    data-slot="textarea"
                                    rows="3"
                                    value={$val(v.cv?.v?.prompt)}
                                    onChange={v.cv?.set?.prompt}
                                    placeholder="e.g. Gold and Platinum customers in Hà Nội who spent over 10 million ₫ on dining in the last 90 days"
                                    style={{
                                      minHeight: '84px',
                                      borderRadius: '16px',
                                      padding: '10px 16px',
                                      boxSizing: 'border-box',
                                      resize: 'vertical',
                                      font: 'inherit',
                                      fontSize: '14px',
                                    }}
                                  />
                                </label>{' '}
                                <button
                                  type="button"
                                  data-slot="button"
                                  data-variant="outline"
                                  onClick={v.cv?.runAi}
                                  disabled={v.cv?.aiDisabled}
                                  style={{
                                    alignSelf: 'flex-end',
                                    height: '36px',
                                    borderRadius: '999px',
                                    padding: '0 16px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="sparkles" />
                                  {$t(v.cv?.aiLabel)}
                                </button>{' '}
                                {v.cv?.aiDone ? (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '10px',
                                        padding: '14px 16px',
                                        borderRadius: '16px',
                                        border: '1px solid var(--border)',
                                      }}
                                    >
                                      <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                        {'AI read your request as these rules'}
                                      </span>
                                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            height: '24px',
                                            padding: '0 10px',
                                            borderRadius: '999px',
                                            background: 'var(--muted)',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {'Tier is Gold, Platinum'}
                                        </span>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            height: '24px',
                                            padding: '0 10px',
                                            borderRadius: '999px',
                                            background: 'var(--muted)',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {'City is Hà Nội'}
                                        </span>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            height: '24px',
                                            padding: '0 10px',
                                            borderRadius: '999px',
                                            background: 'var(--muted)',
                                            fontSize: '12px',
                                            fontWeight: '500',
                                          }}
                                        >
                                          {'Dining spend (90 days) at least 10.000.000 ₫'}
                                        </span>
                                      </div>
                                      <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                        {'Check the rules before continuing. Switch to Smart filter to adjust them.'}
                                      </span>
                                    </div>
                                  </>
                                ) : null}{' '}
                              </>
                            ) : null}{' '}
                            {v.cv?.showTable ? (
                              <>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                  {' '}
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr) minmax(0,1fr)',
                                      gap: '8px',
                                    }}
                                  >
                                    <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          position: 'absolute',
                                          left: '16px',
                                          top: '50%',
                                          transform: 'translateY(-50%)',
                                          display: 'flex',
                                          color: 'var(--muted-foreground)',
                                          pointerEvents: 'none',
                                        }}
                                      >
                                        <Ext $c={DS.Icon} name="search" />
                                      </span>
                                      <input
                                        data-slot="input"
                                        type="search"
                                        aria-label="Search end users"
                                        value={$val(v.cv?.uq)}
                                        onChange={v.cv?.setUq}
                                        placeholder="Search by ID, name or phone"
                                        style={{
                                          width: '100%',
                                          height: '40px',
                                          borderRadius: '999px',
                                          paddingLeft: '40px',
                                          boxSizing: 'border-box',
                                        }}
                                      />
                                    </span>
                                    <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                                      <select
                                        data-slot="input"
                                        aria-label="Tier"
                                        value={$val(v.cv?.tf)}
                                        onChange={v.cv?.setTf}
                                        style={{
                                          width: '100%',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 40px 0 16px',
                                          boxSizing: 'border-box',
                                          appearance: 'none',
                                          WebkitAppearance: 'none',
                                          background: 'var(--card)',
                                          color: 'var(--foreground)',
                                        }}
                                      >
                                        {$for(v, v.cv?.tierOpts, 'o', (v) => (
                                          <>
                                            <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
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
                                    <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                                      <select
                                        data-slot="input"
                                        aria-label="City"
                                        value={$val(v.cv?.cf)}
                                        onChange={v.cv?.setCf}
                                        style={{
                                          width: '100%',
                                          height: '40px',
                                          borderRadius: '999px',
                                          padding: '0 40px 0 16px',
                                          boxSizing: 'border-box',
                                          appearance: 'none',
                                          WebkitAppearance: 'none',
                                          background: 'var(--card)',
                                          color: 'var(--foreground)',
                                        }}
                                      >
                                        {$for(v, v.cv?.cityOpts, 'o', (v) => (
                                          <>
                                            <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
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
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.cv?.tblCount)}
                                  </span>{' '}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'center',
                                      gap: '10px 12px',
                                      marginBottom: '12px',
                                    }}
                                  >
                                    {v.tb_vcv?.hasF ? (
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
                                            value={$val(v.tb_vcv?.f)}
                                            onChange={v.tb_vcv?.setF}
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
                                            {$for(v, v.tb_vcv?.opts, 'o', (v) => (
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
                                        value={$val(v.tb_vcv?.q)}
                                        onChange={v.tb_vcv?.setQ}
                                        placeholder="Search rows"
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
                                      overflowX: 'auto',
                                      border: '1px solid var(--border)',
                                      borderRadius: '16px',
                                      background: 'var(--background)',
                                    }}
                                  >
                                    <table
                                      data-slot="table"
                                      style={{ width: '100%', minWidth: '860px', borderCollapse: 'collapse' }}
                                    >
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap', width: '40px' }}>
                                            <button
                                              type="button"
                                              role="checkbox"
                                              aria-checked={v.cv?.allBox?.pressed}
                                              aria-label={v.cv?.allBox?.aria}
                                              onClick={v.cv?.allBox?.pick}
                                              style={{
                                                display: 'flex',
                                                padding: '0',
                                                border: '0',
                                                background: 'none',
                                                cursor: 'pointer',
                                              }}
                                            >
                                              <span
                                                aria-hidden="true"
                                                style={$css(
                                                  `width:16px;height:16px;flex:none;border-radius:5px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border:1px solid ${v.cv?.allBox?.boxBd ?? ''};background:${v.cv?.allBox?.boxBg ?? ''};color:var(--primary-foreground)`,
                                                )}
                                              >
                                                {v.cv?.allBox?.on ? (
                                                  <>
                                                    <Ext $c={DS.Icon} name="check" />
                                                  </>
                                                ) : null}
                                                {v.cv?.allBox?.part ? (
                                                  <>
                                                    <span
                                                      style={{
                                                        width: '8px',
                                                        height: '2px',
                                                        borderRadius: '1px',
                                                        background: 'var(--primary)',
                                                      }}
                                                    />
                                                  </>
                                                ) : null}
                                              </span>
                                            </button>
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Customer ID'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Name'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Tier'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Phone'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'City'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Card product'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ whiteSpace: 'nowrap', textAlign: 'right' }}
                                          >
                                            {'Total spend (90 days)'}
                                          </th>
                                          <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                            {'Status'}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {' '}
                                        {v.cv?.tblEmpty ? (
                                          <>
                                            <tr data-slot="table-row">
                                              <td
                                                data-slot="table-cell"
                                                colspan="9"
                                                style={{ color: 'var(--muted-foreground)', whiteSpace: 'normal' }}
                                              >
                                                {$t(v.cv?.tblEmptyText)}
                                              </td>
                                            </tr>
                                          </>
                                        ) : null}{' '}
                                        {$for(v, v.cv?.rows, 'u', (v) => (
                                          <>
                                            <tr data-slot="table-row">
                                              <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                                <button
                                                  type="button"
                                                  role="checkbox"
                                                  aria-checked={v.u?.pressed}
                                                  aria-label={v.u?.aria}
                                                  onClick={v.u?.pick}
                                                  style={{
                                                    display: 'flex',
                                                    padding: '0',
                                                    border: '0',
                                                    background: 'none',
                                                    cursor: 'pointer',
                                                  }}
                                                >
                                                  <span
                                                    aria-hidden="true"
                                                    style={$css(
                                                      `width:16px;height:16px;flex:none;border-radius:5px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border:1px solid ${v.u?.boxBd ?? ''};background:${v.u?.boxBg ?? ''};color:var(--primary-foreground)`,
                                                    )}
                                                  >
                                                    {v.u?.on ? (
                                                      <>
                                                        <Ext $c={DS.Icon} name="check" />
                                                      </>
                                                    ) : null}
                                                    {v.u?.part ? (
                                                      <>
                                                        <span
                                                          style={{
                                                            width: '8px',
                                                            height: '2px',
                                                            borderRadius: '1px',
                                                            background: 'var(--primary)',
                                                          }}
                                                        />
                                                      </>
                                                    ) : null}
                                                  </span>
                                                </button>
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  fontSize: '13px',
                                                  whiteSpace: 'nowrap',
                                                  fontFamily: 'var(--font-mono)',
                                                }}
                                              >
                                                {$t(v.u?.id)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ whiteSpace: 'nowrap', fontWeight: '500' }}
                                              >
                                                {$t(v.u?.name)}
                                              </td>
                                              <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                                {$t(v.u?.tier)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                              >
                                                {$t(v.u?.phone)}
                                              </td>
                                              <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                                {$t(v.u?.city)}
                                              </td>
                                              <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                                {$t(v.u?.card)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  whiteSpace: 'nowrap',
                                                  textAlign: 'right',
                                                  fontVariantNumeric: 'tabular-nums',
                                                }}
                                              >
                                                {$t(v.u?.spend)}
                                              </td>
                                              <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:999px;font-size:12px;font-weight:500;background:${v.u?.tone?.bg ?? ''};color:${v.u?.tone?.fg ?? ''};border:1px solid ${v.u?.tone?.bd ?? ''}`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:${v.u?.tone?.dot ?? ''}`,
                                                    )}
                                                  />
                                                  {$t(v.u?.status)}
                                                </span>
                                              </td>
                                            </tr>
                                          </>
                                        ))}{' '}
                                      </tbody>
                                    </table>
                                    {v.tb_vcv?.pg?.show ? (
                                      <>
                                        <div
                                          data-slot="data-table-footer"
                                          style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            alignItems: 'center',
                                            gap: '12px',
                                            padding: '10px 16px',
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
                                            {$t(v.tb_vcv?.pg?.range)}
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
                                                  onClick={v.tb_vcv?.pg?.prev}
                                                  disabled={v.tb_vcv?.pg?.prevDis}
                                                  aria-label="Go to previous page"
                                                  style={$css(
                                                    `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcv?.pg?.prevOp ?? ''}`,
                                                  )}
                                                  className={$cx(undefined, P1)}
                                                >
                                                  <Ext $c={DS.Icon} name="chevron-left" />
                                                  <span>{'Previous'}</span>
                                                </button>
                                              </li>
                                              {$for(v, v.tb_vcv?.pg?.items, 'it', (v) => (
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
                                                          className={$cx(undefined, P1)}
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
                                                  onClick={v.tb_vcv?.pg?.next}
                                                  disabled={v.tb_vcv?.pg?.nextDis}
                                                  aria-label="Go to next page"
                                                  style={$css(
                                                    `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_vcv?.pg?.nextOp ?? ''}`,
                                                  )}
                                                  className={$cx(undefined, P1)}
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
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s4 ? (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                border: '1px solid var(--border)',
                                borderRadius: '16px',
                                overflow: 'hidden',
                              }}
                            >
                              <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '-1px' }}>
                                {' '}
                                {$for(v, v.cv?.review, 'x', (v) => (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        alignItems: 'baseline',
                                        gap: '4px 16px',
                                        padding: '12px 18px',
                                        borderBottom: '1px solid var(--border)',
                                        minWidth: '0',
                                      }}
                                    >
                                      <span
                                        style={{
                                          flex: '0 0 160px',
                                          maxWidth: '100%',
                                          fontSize: '13px',
                                          lineHeight: '20px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.x?.k)}
                                      </span>
                                      <span
                                        style={{
                                          flex: '1 1 240px',
                                          minWidth: '0',
                                          fontSize: '14px',
                                          lineHeight: '20px',
                                          fontWeight: '500',
                                          overflowWrap: 'anywhere',
                                        }}
                                      >
                                        {$t(v.x?.v)}
                                      </span>
                                    </div>
                                  </>
                                ))}{' '}
                              </div>
                            </div>{' '}
                          </>
                        ) : null}{' '}
                        {v.cv?.s5 ? (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                padding: '16px 18px',
                                borderRadius: '16px',
                                background: 'var(--muted)',
                              }}
                            >
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {'Created as Draft'}
                              </span>
                              <span style={{ fontSize: '16px', fontWeight: '600' }}>{$t(v.cv?.made)}</span>
                            </div>{' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                              <span style={{ fontSize: '13px', fontWeight: '500' }}>{'How points are debited'}</span>
                              <div
                                role="radiogroup"
                                aria-label="Debit method"
                                style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                              >
                                {$for(v, v.cv?.dm, 'o', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="radio"
                                      aria-checked={v.o?.on}
                                      onClick={v.o?.pick}
                                      style={$css(
                                        `height:40px;padding:0 18px;border-radius:999px;border:1px solid ${v.o?.bd ?? ''};background:${v.o?.bg ?? ''};cursor:pointer;color:var(--foreground);font:inherit;font-size:14px;font-weight:500`,
                                      )}
                                    >
                                      {$t(v.o?.l)}
                                    </button>
                                  </>
                                ))}
                              </div>
                            </div>{' '}
                            {v.cv?.live ? (
                              <>
                                <div
                                  role="status"
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '14px 16px',
                                    borderRadius: '16px',
                                    background: 'var(--status-success-bg)',
                                    color: 'var(--status-success-fg)',
                                    border: '1px solid var(--status-success-border)',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="check" />
                                  {
                                    'Integration test passed. This value proposition is Live and ready for pricing policies.'
                                  }
                                </div>
                              </>
                            ) : null}{' '}
                          </>
                        ) : null}{' '}
                      </div>{' '}
                      <div
                        data-ub-dw-foot=""
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '16px 28px',
                          boxShadow: '0 -10px 24px -14px rgba(15,23,42,.22)',
                          position: 'relative',
                          zIndex: '2',
                        }}
                      >
                        {' '}
                        <span style={{ flex: '1', fontSize: '13px', color: 'var(--muted-foreground)' }}>
                          {$t(v.cv?.stepOf)}
                        </span>{' '}
                        {v.cv?.hasBack ? (
                          <>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="secondary"
                              onClick={v.cv?.back}
                              style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                            >
                              {'Back'}
                            </button>
                          </>
                        ) : null}{' '}
                        <button
                          type="button"
                          data-slot="button"
                          data-variant="default"
                          disabled={v.cv?.nextDisabled}
                          onClick={v.cv?.next}
                          style={{ height: '40px', borderRadius: '999px', padding: '0 20px' }}
                        >
                          {$t(v.cv?.nextLabel)}
                        </button>{' '}
                      </div>
                    </aside>
                  </>
                ) : null}
                {v.cv?.toast ? (
                  <>
                    <div
                      data-ub-toast=""
                      role="status"
                      style={{
                        position: 'fixed',
                        left: '50%',
                        bottom: '24px',
                        transform: 'translateX(-50%)',
                        zIndex: '70',
                        padding: '12px 18px',
                        borderRadius: '999px',
                        background: 'var(--foreground)',
                        color: 'var(--background)',
                        fontSize: '14px',
                        boxShadow: 'var(--shadow-lg)',
                      }}
                    >
                      {$t(v.cv?.toastMsg)}
                    </div>
                  </>
                ) : null}
              </div>,
            ]}
          </Ext>
        </>
      ) : null}{' '}
      {v.cm?.open ? (
        <>
          <div
            data-slot="dialog-overlay"
            role="presentation"
            onClick={v.cm?.close}
            style={{
              position: 'fixed',
              inset: '0',
              zIndex: '60',
              background: 'rgba(0,0,0,.5)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '40px 20px',
              overflowY: 'auto',
            }}
          >
            <div
              data-inline=""
              data-slot="dialog-content"
              role="dialog"
              aria-modal="true"
              aria-label="Customer value"
              onClick={v.cm?.stop}
              style={{
                width: '100%',
                maxWidth: '1200px',
                background: 'var(--background)',
                borderRadius: '14px',
                boxShadow: 'var(--shadow-lg)',
                display: 'flex',
                flexDirection: 'column',
                padding: '0',
                gap: '0',
              }}
            >
              {' '}
              <div
                className="cv-th"
                data-tier={v.cm?.tkey}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '20px 28px 40px',
                }}
              >
                <span
                  aria-hidden="true"
                  className="cv-th-art"
                  style={$css(`background-image:url('assets/icons/tier/hdw-${v.cm?.tkey ?? ''}.png')`)}
                />
                <span
                  style={{
                    position: 'relative',
                    zIndex: '1',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    minWidth: '0',
                  }}
                >
                  {v.cm?.hasTier ? (
                    <>
                      <span aria-hidden="true" className="cv-th-ava">
                        <img
                          src={`assets/icons/tier/orb-${v.cm?.tkey ?? ''}.png`}
                          alt=""
                          style={{ width: '92%', height: '92%', objectFit: 'contain' }}
                        />
                      </span>
                    </>
                  ) : null}
                  <span style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                    <h2 style={{ margin: '0', fontSize: '18px', lineHeight: '26px', fontWeight: '600' }}>
                      {'Customer value'}
                    </h2>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: 'var(--foreground)',
                        }}
                      >
                        {$t(v.cm?.cid)}
                      </span>
                      {v.cm?.hasTl ? (
                        <>
                          <span
                            className="cv-th-chip"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              height: '22px',
                              padding: '0 10px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: '600',
                            }}
                          >
                            {$t(v.cm?.tlabel)}
                          </span>
                        </>
                      ) : null}
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  data-slot="button"
                  data-variant="ghost"
                  data-size="icon"
                  aria-label="Close"
                  onClick={v.cm?.close}
                  style={{ position: 'relative', zIndex: '1' }}
                >
                  <Ext $c={DS.Icon} name="x" />
                </button>
              </div>{' '}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', padding: '24px 28px' }}>
                {' '}
                <section aria-label="Wallets" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {' '}
                  {v.cm?.multiW ? (
                    <>
                      <div
                        data-variant="line"
                        data-slot="tabs-list"
                        role="tablist"
                        data-ub-boxed=""
                        aria-label="Wallets"
                        style={{
                          flex: 'none',
                          display: 'flex',
                          gap: '4px',
                          padding: '0',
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
                        {$for(v, v.cm?.tabs, 'o', (v) => (
                          <>
                            <button
                              data-state={v.o?.st}
                              data-slot="tabs-trigger"
                              type="button"
                              role="tab"
                              aria-selected={v.o?.sel}
                              onClick={v.o?.go}
                              style={{
                                flex: 'none',
                                height: '38px',
                                padding: '0 16px',
                                border: 'none',
                                borderRadius: '999px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                                background: 'transparent',
                              }}
                            >
                              {$t(v.o?.l)}
                            </button>
                          </>
                        ))}
                      </div>
                    </>
                  ) : null}{' '}
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="outline"
                      data-size="icon"
                      aria-label="Previous wallet"
                      onClick={v.cm?.prev}
                      disabled={v.cm?.noPrev}
                      style={{ flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="chevron-left" />
                    </button>
                    <div
                      id="cm-wallet-scroller"
                      style={{ flex: '1', minWidth: '0', overflow: 'hidden', padding: '6px 0 10px' }}
                    >
                      <div
                        style={$css(
                          `display:flex;gap:12px;transition:transform 300ms ease;transform:${v.cm?.trackX ?? ''}`,
                        )}
                      >
                        {$for(v, v.cm?.slides, 'w', (v) => (
                          <>
                            <button
                              type="button"
                              className="cv-wc"
                              data-tn={v.w?.tn}
                              id={v.w?.id}
                              aria-pressed={v.w?.sel}
                              aria-label={`${v.w?.code ?? ''} ${v.w?.kind ?? ''} wallet`}
                              onClick={v.w?.go}
                              style={$css(
                                `flex:0 0 calc((100% - 24px) / 3);box-sizing:border-box;min-height:228px;position:relative;overflow:hidden;transition:opacity 300ms ease, transform 300ms ease;opacity:${v.w?.op ?? ''};visibility:${v.w?.vis ?? ''};transform:scale(${v.w?.sc ?? ''});display:flex;flex-direction:column;justify-content:space-between;gap:10px;text-align:left;padding:20px 22px;border-radius:20px;cursor:pointer;font-family:inherit;min-width:0`,
                              )}
                            >
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  pointerEvents: 'none',
                                  background:
                                    'radial-gradient(120% 90% at 85% 0%, rgba(255,255,255,.7), transparent 55%), radial-gradient(80% 70% at 0% 100%, rgba(255,255,255,.35), transparent 60%)',
                                }}
                              />
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'absolute',
                                  right: '-30%',
                                  top: '-20%',
                                  width: '90%',
                                  height: '160%',
                                  borderRadius: '50%',
                                  border: '1.5px solid rgba(255,255,255,.7)',
                                  pointerEvents: 'none',
                                }}
                              />
                              <span
                                style={{
                                  position: 'relative',
                                  flex: 'none',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: '10px',
                                  width: '100%',
                                }}
                              >
                                <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0' }}>
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      flex: 'none',
                                      width: '32px',
                                      height: '32px',
                                      borderRadius: '10px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: 'rgba(255,255,255,.65)',
                                      border: '1px solid rgba(255,255,255,.95)',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="wallet" />
                                  </span>
                                </span>
                                <span
                                  style={{
                                    flex: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    height: '22px',
                                    padding: '0 9px',
                                    borderRadius: '999px',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10px',
                                    fontWeight: '600',
                                    letterSpacing: '.06em',
                                    background: 'rgba(255,255,255,.65)',
                                    border: '1px solid rgba(255,255,255,.95)',
                                  }}
                                >
                                  {$t(v.w?.kind)}
                                </span>
                              </span>
                              <span
                                style={{
                                  position: 'relative',
                                  flex: 'none',
                                  fontSize: '14px',
                                  lineHeight: '20px',
                                  fontWeight: '500',
                                  display: '-webkit-box',
                                  WebkitLineClamp: '2',
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                }}
                              >
                                {$t(v.w?.name)}
                              </span>
                              <span
                                aria-hidden="true"
                                style={{
                                  position: 'relative',
                                  flex: 'none',
                                  width: '40px',
                                  height: '30px',
                                  borderRadius: '7px',
                                  background: 'linear-gradient(135deg,#f4f4f4,#c9c9c9)',
                                  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)',
                                }}
                              />
                              <span
                                style={{
                                  position: 'relative',
                                  flex: 'none',
                                  display: 'flex',
                                  alignItems: 'flex-end',
                                  justifyContent: 'space-between',
                                  gap: '12px',
                                  width: '100%',
                                }}
                              >
                                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                  <span style={{ fontSize: '12px', fontWeight: '500', opacity: '.85' }}>
                                    {'Balance'}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: '30px',
                                      lineHeight: '34px',
                                      fontWeight: '600',
                                      letterSpacing: '-0.02em',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.w?.bal)}
                                  </span>
                                  {v.w?.isInt ? (
                                    <>
                                      <span
                                        style={{
                                          display: 'flex',
                                          flexWrap: 'wrap',
                                          gap: '2px 12px',
                                          fontFamily: 'var(--font-mono)',
                                          fontSize: '11px',
                                          opacity: '.9',
                                        }}
                                      >
                                        <span>
                                          <>
                                            {'res '}
                                            {$t(v.w?.res)}
                                          </>
                                        </span>
                                        <span>
                                          <>
                                            {'pend '}
                                            {$t(v.w?.pend)}
                                          </>
                                        </span>
                                        <span>
                                          <>
                                            {'exp '}
                                            {$t(v.w?.exp)}
                                          </>
                                        </span>
                                      </span>
                                    </>
                                  ) : null}
                                  {v.w?.isExt ? (
                                    <>
                                      <span style={{ fontSize: '11px', opacity: '.9' }}>{$t(v.w?.sync)}</span>
                                    </>
                                  ) : null}
                                </span>
                                <span
                                  style={{
                                    flex: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-end',
                                    gap: '2px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '14px',
                                      fontWeight: '600',
                                      letterSpacing: '.04em',
                                    }}
                                  >
                                    {$t(v.w?.code)}
                                  </span>
                                  <span style={{ fontSize: '11px', opacity: '.85' }}>{$t(v.w?.sotShort)}</span>
                                </span>
                              </span>
                            </button>
                          </>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      data-slot="button"
                      data-variant="outline"
                      data-size="icon"
                      aria-label="Next wallet"
                      onClick={v.cm?.next}
                      disabled={v.cm?.noNext}
                      style={{ flex: 'none', borderRadius: '999px' }}
                    >
                      <Ext $c={DS.Icon} name="chevron-right" />
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '6px' }}>
                    {$for(v, v.cm?.wallets, 'w', (v) => (
                      <>
                        <button
                          type="button"
                          aria-label={`Go to ${v.w?.code ?? ''}`}
                          onClick={v.w?.go}
                          style={$css(
                            `width:${v.w?.dotW ?? ''};height:6px;padding:0;border:none;border-radius:999px;cursor:pointer;background:${v.w?.dot ?? ''};transition:width 200ms ease`,
                          )}
                        />
                      </>
                    ))}
                  </div>{' '}
                </section>{' '}
                <section aria-label="Wallet overview" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <h3 style={{ margin: '0', fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                      {'Wallet overview'}
                    </h3>
                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                      {
                        'Balance is derived from ledger transactions — LoyalCore Benefits Platform is the source of truth.'
                      }
                    </span>
                  </div>{' '}
                  <div
                    data-ub-metrics=""
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,190px),1fr))',
                      gap: '12px',
                    }}
                  >
                    {$for(v, v.cm?.kpis, 'k', (v) => (
                      <>
                        <div
                          style={$css(
                            `min-width:0;display:flex;flex-direction:column;gap:10px;padding:20px 22px;box-sizing:border-box;border-radius:20px;background:var(--card);border:1px solid ${v.k?.mc?.bd ?? ''}`,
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
                              <Ext $c={DS.Icon} name={v.k?.mc?.icon} />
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
                    ))}
                  </div>{' '}
                </section>{' '}
                <section aria-label="History" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <h3 style={{ margin: '0', fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                      {'History'}
                    </h3>
                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                      {
                        'Every value lot on this wallet — how it was received, what remains and when it expires. Spent earliest-expiry first.'
                      }
                    </span>
                  </div>{' '}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                    <span style={{ position: 'relative', display: 'flex', flex: '1 1 260px', minWidth: '0' }}>
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: '16px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          display: 'flex',
                          color: 'var(--muted-foreground)',
                          pointerEvents: 'none',
                        }}
                      >
                        <Ext $c={DS.Icon} name="search" />
                      </span>
                      <input
                        data-slot="input"
                        type="search"
                        aria-label="Search history"
                        value={$val(v.cm?.q)}
                        onChange={v.cm?.onQ}
                        placeholder="Search lot, source or what happened…"
                        style={{ width: '100%', height: '40px', borderRadius: '999px', paddingLeft: '40px' }}
                      />
                    </span>
                    <span style={{ position: 'relative', display: 'flex', flex: '0 0 200px' }}>
                      <select
                        data-slot="input"
                        aria-label="Time period"
                        value={$val(v.cm?.per)}
                        onChange={v.cm?.onPer}
                        style={{
                          width: '100%',
                          height: '40px',
                          borderRadius: '999px',
                          padding: '0 40px 0 16px',
                          appearance: 'none',
                          WebkitAppearance: 'none',
                          cursor: 'pointer',
                        }}
                      >
                        {$for(v, v.cm?.periods, 'p', (v) => (
                          <>
                            <option value={$val(v.p?.v)}>{$t(v.p?.l)}</option>
                          </>
                        ))}
                      </select>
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
                      </span>
                    </span>
                    {v.cm?.hasLotTabs ? (
                      <>
                        <div
                          data-variant="default"
                          data-slot="tabs-list"
                          role="tablist"
                          aria-label="Filter lots by source"
                          style={{
                            flex: 'none',
                            maxWidth: '100%',
                            display: 'flex',
                            gap: '2px',
                            padding: '4px',
                            borderRadius: '999px',
                            border: '1px solid var(--border)',
                            background: 'var(--card)',
                            overflowX: 'auto',
                          }}
                        >
                          {$for(v, v.cm?.lotTabs, 'o', (v) => (
                            <>
                              <button
                                data-slot="tabs-trigger"
                                type="button"
                                role="tab"
                                aria-selected={v.o?.sel}
                                onClick={v.o?.go}
                                style={$css(
                                  `flex:none;height:32px;padding:0 14px;border:none;border-radius:999px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:500;white-space:nowrap;background:${v.o?.bg ?? ''};color:${v.o?.fg ?? ''}`,
                                )}
                              >
                                {$t(v.o?.l)}
                              </button>
                            </>
                          ))}
                        </div>
                      </>
                    ) : null}
                  </div>{' '}
                  {v.cm?.noLots ? (
                    <>
                      <div
                        style={{
                          padding: '16px',
                          borderRadius: '12px',
                          border: '1px dashed var(--border)',
                          fontSize: '14px',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        {$t(v.cm?.lotsEmpty)}
                      </div>
                    </>
                  ) : null}
                  {v.cm?.noLotMatch ? (
                    <>
                      <div
                        style={{
                          padding: '16px',
                          borderRadius: '12px',
                          border: '1px dashed var(--border)',
                          fontSize: '14px',
                          color: 'var(--muted-foreground)',
                        }}
                      >
                        {'No lot matches. Try another keyword or a longer time period.'}
                      </div>
                    </>
                  ) : null}{' '}
                  {v.cm?.hasLotRows ? (
                    <>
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
                          style={{ width: '100%', minWidth: '1000px', borderCollapse: 'collapse' }}
                        >
                          <thead data-slot="table-header">
                            <tr data-slot="table-row">
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Lot'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Source'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'What happened'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
                                {'Amount'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
                                {'Remaining'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Granted'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Expires'}
                              </th>
                              <th data-slot="table-head" style={{ whiteSpace: 'nowrap' }}>
                                {'Status'}
                              </th>
                            </tr>
                          </thead>
                          <tbody data-slot="table-body">
                            {$for(v, v.cm?.lotsShown, 'l', (v) => (
                              <>
                                <tr data-slot="table-row">
                                  <td
                                    data-slot="table-cell"
                                    style={{ fontSize: '13px', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}
                                  >
                                    {$t(v.l?.id)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                    {$t(v.l?.src)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'normal', minWidth: '200px' }}>
                                    {$t(v.l?.what)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      whiteSpace: 'nowrap',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.l?.amt)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{
                                      whiteSpace: 'nowrap',
                                      textAlign: 'right',
                                      fontVariantNumeric: 'tabular-nums',
                                    }}
                                  >
                                    {$t(v.l?.rem)}
                                    <span style={{ color: 'var(--status-warning-fg)' }}>{$t(v.l?.held)}</span>
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.l?.gr)}
                                  </td>
                                  <td
                                    data-slot="table-cell"
                                    style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}
                                  >
                                    {$t(v.l?.ex)}
                                  </td>
                                  <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                    <span
                                      style={$css(
                                        `display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:999px;font-size:12px;font-weight:500;background:${v.l?.tone?.bg ?? ''};color:${v.l?.tone?.fg ?? ''};border:1px solid ${v.l?.tone?.bd ?? ''}`,
                                      )}
                                    >
                                      <span
                                        style={$css(
                                          `width:6px;height:6px;border-radius:999px;background:${v.l?.tone?.dot ?? ''}`,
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
                      </div>
                    </>
                  ) : null}{' '}
                </section>{' '}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
