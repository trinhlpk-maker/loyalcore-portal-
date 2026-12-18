// Generated from client-management-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $hostStyle, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import head1 from './head-1.css?raw';
import head2 from './head-2.css?raw';
import head3 from './head-3.css?raw';
import head4 from './head-4.css?raw';

const HEAD = [
  {
    tag: 'META',
    i: 0,
    attrs: { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    text: '',
    outer: '<meta name="viewport" content="width=device-width, initial-scale=1">',
  },
  { tag: 'STYLE', i: 1, attrs: { 'data-ub-stepper': '' }, text: head1 },
  { tag: 'STYLE', i: 2, attrs: {}, text: head2 },
  { tag: 'STYLE', i: 3, attrs: {}, text: head3 },
  { tag: 'STYLE', i: 4, attrs: { 'data-ub-dw-kit': '' }, text: head4 },
];
const P0 = $pseudo('hover', 'background:var(--accent, var(--muted))');
const P1 = $pseudo('hover', 'color:var(--foreground)');
const P2 = $pseudo('hover', 'background:var(--muted)');
const P3 = $pseudo('hover', 'background:var(--accent)');
const P4 = $pseudo('hover', 'color:var(--destructive);background:var(--accent)');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function ClientManagementV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext
        $c={$g(v.shellName)}
        view="admin"
        active="clients"
        tabs={v.shellTabs}
        dark={v.dark}
        onToggleDark={v.toggleDark}
      >
        {[
          <div
            key={0}
            data-screen-label="Client Management · Tenant Admin"
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            {v.cInvOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.cInvClose}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    aria-label={v.cInvDlgTitle}
                    onClick={v.cInvStop}
                    style={{
                      width: '100%',
                      maxWidth: '520px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    {' '}
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>
                          {$t(v.cInvDlgTitle)}
                        </span>
                        <span
                          data-info-tip={v.cInvHint}
                          tabindex="0"
                          role="img"
                          aria-label={v.cInvHint}
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.cInvClose}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>{' '}
                    <div
                      style={{
                        flex: '1 1 auto',
                        minHeight: '0',
                        overflow: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        padding: '24px',
                      }}
                    >
                      {' '}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {' '}
                        <label style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>
                            {'Email'}
                            <span aria-hidden="true" style={{ color: 'var(--destructive)', marginLeft: '2px' }}>
                              {'*'}
                            </span>
                          </span>
                          <input
                            data-slot="input"
                            type="email"
                            value={$val(v.cInvF?.email)}
                            onChange={v.cInvOnEmail}
                            placeholder="admin@congty.vn"
                            aria-invalid={v.cInvInvalid}
                            style={{
                              height: '36px',
                              width: '100%',
                              borderRadius: '999px',
                              padding: '0 14px',
                              boxSizing: 'border-box',
                              background: 'var(--glass-inner)',
                            }}
                          />
                        </label>{' '}
                        <label style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{$t(v.cInvNameL)}</span>
                          <input
                            data-slot="input"
                            type="text"
                            value={$val(v.cInvF?.name)}
                            onChange={v.cInvOnName}
                            placeholder={v.cInvNamePh}
                            style={{
                              height: '36px',
                              width: '100%',
                              borderRadius: '999px',
                              padding: '0 14px',
                              boxSizing: 'border-box',
                              background: 'var(--glass-inner)',
                            }}
                          />
                        </label>{' '}
                        <label style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '500' }}>{$t(v.cInvRoleL)}</span>
                          <input
                            data-slot="input"
                            type="text"
                            value={$val(v.cInvRoleV)}
                            readonly=""
                            aria-readonly="true"
                            style={{
                              height: '36px',
                              width: '100%',
                              borderRadius: '999px',
                              padding: '0 14px',
                              boxSizing: 'border-box',
                              background: 'var(--muted)',
                              color: 'var(--muted-foreground)',
                            }}
                          />
                        </label>{' '}
                      </div>{' '}
                      {v.cInvHasErr ? (
                        <>
                          <span style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}>
                            {$t(v.cInvErr)}
                          </span>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="outline"
                        onClick={v.cInvClose}
                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                      >
                        {$t(v.cInvCancel)}
                      </button>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="default"
                        onClick={v.cInvSend}
                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                      >
                        {$t(v.cInvSendL)}
                      </button>
                    </div>{' '}
                  </div>
                </div>
              </>
            ) : null}
            {v.ctAOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.ctAClose}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    aria-label={v.ctATitle}
                    onClick={v.ctStop}
                    style={{
                      width: '100%',
                      maxWidth: '560px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <span
                        style={{ flex: '1', minWidth: '0', fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}
                      >
                        {$t(v.ctATitle)}
                      </span>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.ctAClose}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    {v.ctAUp ? (
                      <>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                          <label
                            data-no-desc-tip=""
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px',
                              padding: '24px 16px',
                              border: '1.5px dashed var(--border)',
                              borderRadius: '16px',
                              background: 'var(--glass-inner)',
                              cursor: 'pointer',
                              textAlign: 'center',
                            }}
                          >
                            <input
                              type="file"
                              accept=".pdf,.png,.jpg"
                              onChange={v.ctA?.onFile}
                              style={{ display: 'none' }}
                            />
                            <Ext $c={DS.Icon} name="upload" />
                            <span
                              data-no-desc-tip=""
                              style={{ fontSize: '14px', fontWeight: '500', overflowWrap: 'anywhere' }}
                            >
                              {$t(v.ctA?.dzTitle)}
                            </span>
                            <span data-no-desc-tip="" style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                              {$t(v.dzHint)}
                            </span>
                          </label>
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{$t(v.sgDateL)}</span>
                            <input
                              data-slot="input"
                              type="date"
                              value={$val(v.ctA?.sgDate)}
                              onChange={v.ctA?.onSgDate}
                              style={{
                                height: '40px',
                                width: '100%',
                                borderRadius: '999px',
                                padding: '0 14px',
                                boxSizing: 'border-box',
                                background: 'var(--glass-inner)',
                              }}
                            />
                          </label>
                        </div>
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '12px',
                            padding: '16px 24px',
                            borderTop: '1px solid var(--border)',
                            background: 'var(--muted)',
                          }}
                        >
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            onClick={v.ctAClose}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.cancelL2)}
                          </button>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="default"
                            onClick={v.ctA?.upload}
                            disabled={v.ctA?.sgDis}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.sgBtn)}
                          </button>
                        </div>
                      </>
                    ) : null}
                    {v.ctARn ? (
                      <>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.curTermL)}</span>
                            <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.ctA?.meta)}</span>
                          </div>
                          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '13px', fontWeight: '500' }}>{$t(v.rnLabel)}</span>
                            <input
                              data-slot="input"
                              type="date"
                              value={$val(v.ctA?.rnDate)}
                              onChange={v.ctA?.onRn}
                              style={{
                                height: '40px',
                                width: '100%',
                                borderRadius: '999px',
                                padding: '0 14px',
                                boxSizing: 'border-box',
                                background: 'var(--glass-inner)',
                              }}
                            />
                          </label>
                        </div>
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '12px',
                            padding: '16px 24px',
                            borderTop: '1px solid var(--border)',
                            background: 'var(--muted)',
                          }}
                        >
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            onClick={v.ctAClose}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.cancelL2)}
                          </button>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="default"
                            onClick={v.ctA?.renew}
                            disabled={v.ctA?.rnDis}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.rnBtn)}
                          </button>
                        </div>
                      </>
                    ) : null}
                    {v.ctAAm ? (
                      <>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                          <label
                            data-no-desc-tip=""
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px',
                              padding: '24px 16px',
                              border: '1.5px dashed var(--border)',
                              borderRadius: '16px',
                              background: 'var(--glass-inner)',
                              cursor: 'pointer',
                              textAlign: 'center',
                            }}
                          >
                            <input
                              type="file"
                              accept=".pdf,.png,.jpg,.docx"
                              onChange={v.ctA?.onAmFile}
                              style={{ display: 'none' }}
                            />
                            <Ext $c={DS.Icon} name="upload" />
                            <span
                              data-no-desc-tip=""
                              style={{ fontSize: '14px', fontWeight: '500', overflowWrap: 'anywhere' }}
                            >
                              {$t(v.ctA?.amLabel)}
                            </span>
                            <span data-no-desc-tip="" style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                              {'PDF, PNG, JPG, DOCX · ≤ 10 MB'}
                            </span>
                          </label>
                        </div>
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '12px',
                            padding: '16px 24px',
                            borderTop: '1px solid var(--border)',
                            background: 'var(--muted)',
                          }}
                        >
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            onClick={v.ctAClose}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.cancelL2)}
                          </button>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="default"
                            onClick={v.ctA?.amend}
                            disabled={v.ctA?.amDis}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                          >
                            {$t(v.amBtn)}
                          </button>
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
              </>
            ) : null}
            {v.termOpen ? (
              <>
                <div
                  data-slot="alert-dialog-overlay"
                  onClick={v.termCancel}
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                >
                  <div
                    data-size="default"
                    data-inline=""
                    data-slot="alert-dialog-content"
                    role="alertdialog"
                    aria-modal="true"
                    aria-label={v.termTitle}
                    onClick={v.stop2}
                    style={{
                      width: '100%',
                      maxWidth: '560px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>
                          {$t(v.termTitle)}
                        </span>
                        <span
                          data-info-tip={v.termText}
                          tabindex="0"
                          role="img"
                          aria-label={v.termText}
                          style={{
                            display: 'inline-flex',
                            flex: 'none',
                            color: 'var(--muted-foreground)',
                            cursor: 'help',
                          }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.termCancel}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    <div style={{ padding: '24px' }}>
                      <label style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '500' }}>
                          {$t(v.termReasonL)}
                          <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                        </span>
                        <textarea
                          data-slot="textarea"
                          rows="3"
                          value={$val(v.termReason)}
                          onChange={v.onTermReason}
                          aria-invalid={v.termInv}
                          style={{
                            borderRadius: '16px',
                            padding: '10px 14px',
                            fontFamily: 'inherit',
                            fontSize: '14px',
                            width: '100%',
                            boxSizing: 'border-box',
                            minHeight: '96px',
                            background: 'var(--glass-inner)',
                          }}
                        />
                        {v.termHasErr ? (
                          <>
                            <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>{$t(v.termErr)}</span>
                          </>
                        ) : null}
                      </label>
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="outline"
                        onClick={v.termCancel}
                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                      >
                        {$t(v.cancelL2)}
                      </button>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="destructive"
                        onClick={v.termOk}
                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                      >
                        {$t(v.termOkL)}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {v.docOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.docClose}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    aria-label={v.docTitle}
                    onClick={v.ctStop}
                    style={{
                      width: '100%',
                      maxWidth: '880px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>
                          {$t(v.docTitle)}
                        </span>
                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)', overflowWrap: 'anywhere' }}>
                          <>
                            {$t(v.docName)}
                            {' · '}
                            {$t(v.docMeta)}
                          </>
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.docClose}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    <div style={{ flex: '1 1 auto', minHeight: '0', overflow: 'auto', padding: '24px' }}>
                      {v.docIsImg ? (
                        <>
                          <img
                            src={v.docUrl}
                            alt={v.docName}
                            style={{
                              display: 'block',
                              maxWidth: '100%',
                              margin: '0 auto',
                              borderRadius: '12px',
                              border: '1px solid var(--border)',
                            }}
                          />
                        </>
                      ) : null}
                      {v.docIsPdf ? (
                        <>
                          <iframe
                            src={v.docUrl}
                            title={v.docName}
                            style={{
                              width: '100%',
                              height: '65vh',
                              border: '1px solid var(--border)',
                              borderRadius: '12px',
                            }}
                          />
                        </>
                      ) : null}
                      {v.docNone ? (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '16px',
                              padding: '16px 0',
                            }}
                          >
                            <div
                              aria-hidden="true"
                              style={{
                                width: 'min(100%,420px)',
                                aspectRatio: '1/1.3',
                                borderRadius: '12px',
                                border: '1px solid var(--border)',
                                background: 'var(--card)',
                                boxShadow: 'var(--shadow-xs)',
                                padding: '32px',
                                boxSizing: 'border-box',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                              }}
                            >
                              <div
                                style={{
                                  height: '14px',
                                  width: '55%',
                                  borderRadius: '4px',
                                  background: 'var(--muted)',
                                }}
                              />
                              <div
                                style={{ height: '8px', width: '35%', borderRadius: '4px', background: 'var(--muted)' }}
                              />
                              <div style={{ height: '1px', background: 'var(--border)', margin: '8px 0' }} />
                              <div style={{ height: '8px', borderRadius: '4px', background: 'var(--muted)' }} />
                              <div style={{ height: '8px', borderRadius: '4px', background: 'var(--muted)' }} />
                              <div
                                style={{ height: '8px', width: '80%', borderRadius: '4px', background: 'var(--muted)' }}
                              />
                              <div style={{ height: '8px', borderRadius: '4px', background: 'var(--muted)' }} />
                              <div
                                style={{ height: '8px', width: '65%', borderRadius: '4px', background: 'var(--muted)' }}
                              />
                              <div style={{ flex: '1' }} />
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div
                                  style={{ height: '24px', width: '30%', borderBottom: '1px solid var(--foreground)' }}
                                />
                                <div
                                  style={{ height: '24px', width: '30%', borderBottom: '1px solid var(--foreground)' }}
                                />
                              </div>
                            </div>
                            <span
                              style={{
                                maxWidth: '520px',
                                textAlign: 'center',
                                fontSize: '13px',
                                lineHeight: '20px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {$t(v.docNoneT)}
                            </span>
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="outline"
                        onClick={v.docClose}
                        style={{ height: '40px', borderRadius: '999px', padding: '0 18px' }}
                      >
                        {$t(v.docCloseL)}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {v.finFormOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.finCancel}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    onClick={v.finStop}
                    style={{
                      width: '100%',
                      maxWidth: '640px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>
                          {$t(v.finEditL)}
                        </span>
                        <span
                          data-info-tip={v.finFormNote}
                          tabindex="0"
                          role="img"
                          aria-label={v.finFormNote}
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.finCancel}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    <div style={{ flex: '1 1 auto', minHeight: '0', overflow: 'auto', padding: '24px' }}>
                      <div
                        style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '20px' }}
                        data-two-col="1"
                      >
                        {$for(v, v.finFields, 'f', (v) => (
                          <>
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                {$t(v.f?.label)}
                                {v.f?.req ? (
                                  <>
                                    <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                  </>
                                ) : null}
                              </span>
                              {v.f?.isText ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="text"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    placeholder={v.f?.ph}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isDate ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="date"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isSel ? (
                                <>
                                  <select
                                    data-slot="native-select"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      border: '1px solid var(--input)',
                                      background: 'var(--glass-inner)',
                                      color: 'var(--foreground)',
                                      fontFamily: 'inherit',
                                      fontSize: '14px',
                                      boxShadow: 'var(--shadow-xs)',
                                    }}
                                  >
                                    {$for(v, v.f?.opts, 'o', (v) => (
                                      <>
                                        <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                      </>
                                    ))}
                                  </select>
                                </>
                              ) : null}
                              {v.f?.hasErr ? (
                                <>
                                  <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>{$t(v.f?.err)}</span>
                                </>
                              ) : null}
                            </label>
                          </>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="outline"
                        data-size="sm"
                        onClick={v.finCancel}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.cancelL2)}
                      </button>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="default"
                        data-size="sm"
                        onClick={v.finSave}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.finSaveL)}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {v.ctFormOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.ctCancel}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    onClick={v.ctStop}
                    style={{
                      width: '100%',
                      maxWidth: '640px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>{$t(v.ctAddL)}</span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.ctCancel}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    <div style={{ flex: '1 1 auto', minHeight: '0', overflow: 'auto', padding: '24px' }}>
                      <div
                        style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '20px' }}
                        data-two-col="1"
                      >
                        {$for(v, v.ctFields, 'f', (v) => (
                          <>
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                {$t(v.f?.label)}
                                {v.f?.req ? (
                                  <>
                                    <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                  </>
                                ) : null}
                              </span>
                              {v.f?.isText ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="text"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    placeholder={v.f?.ph}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isDate ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="date"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isSel ? (
                                <>
                                  <select
                                    data-slot="native-select"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      border: '1px solid var(--input)',
                                      background: 'var(--glass-inner)',
                                      color: 'var(--foreground)',
                                      fontFamily: 'inherit',
                                      fontSize: '14px',
                                      boxShadow: 'var(--shadow-xs)',
                                    }}
                                  >
                                    {$for(v, v.f?.opts, 'o', (v) => (
                                      <>
                                        <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                      </>
                                    ))}
                                  </select>
                                </>
                              ) : null}
                              {v.f?.hasErr ? (
                                <>
                                  <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>{$t(v.f?.err)}</span>
                                </>
                              ) : null}
                            </label>
                          </>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="outline"
                        data-size="sm"
                        onClick={v.ctCancel}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.cancelL2)}
                      </button>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="default"
                        data-size="sm"
                        onClick={v.ctSave}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.ctSaveL)}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {v.leFormOpen ? (
              <>
                <div
                  data-slot="dialog-overlay"
                  style={{
                    position: 'fixed',
                    inset: '0',
                    zIndex: '1000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '16px',
                    background: 'rgba(10,10,20,.45)',
                  }}
                  onClick={v.leCancel}
                >
                  <div
                    data-inline=""
                    data-slot="dialog-content"
                    role="dialog"
                    aria-modal="true"
                    onClick={v.leStop}
                    style={{
                      width: '100%',
                      maxWidth: '640px',
                      maxHeight: 'calc(100vh - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: '24px',
                      background: 'var(--popover, var(--card))',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                      boxShadow: '0 24px 64px rgba(0,0,0,.25)',
                      overflow: 'hidden',
                      padding: '0',
                      gap: '0',
                    }}
                  >
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '24px 24px 0',
                      }}
                    >
                      <div style={{ flex: '1', minWidth: '0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '18px', lineHeight: '28px', fontWeight: '600' }}>{$t(v.leAddL)}</span>
                        <span
                          data-info-tip={v.leNote}
                          tabindex="0"
                          role="img"
                          aria-label={v.leNote}
                          style={{ display: 'inline-flex', color: 'var(--muted-foreground)', cursor: 'help' }}
                        >
                          <Ext $c={DS.Icon} name="info" />
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Close"
                        onClick={v.leCancel}
                        style={{
                          flex: 'none',
                          width: '32px',
                          height: '32px',
                          margin: '-4px -8px 0 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '999px',
                          cursor: 'pointer',
                          color: 'var(--foreground)',
                        }}
                      >
                        <Ext $c={DS.Icon} name="x" />
                      </button>
                    </div>
                    <div style={{ flex: '1 1 auto', minHeight: '0', overflow: 'auto', padding: '24px' }}>
                      <div
                        style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '20px' }}
                        data-two-col="1"
                      >
                        {$for(v, v.leFields, 'f', (v) => (
                          <>
                            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}>
                              <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                {$t(v.f?.label)}
                                {v.f?.req ? (
                                  <>
                                    <span style={{ color: 'var(--destructive)' }}>{' *'}</span>
                                  </>
                                ) : null}
                              </span>
                              {v.f?.isText ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="text"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    placeholder={v.f?.ph}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isDate ? (
                                <>
                                  <input
                                    data-slot="input"
                                    type="date"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      boxSizing: 'border-box',
                                      background: 'var(--glass-inner)',
                                    }}
                                  />
                                </>
                              ) : null}
                              {v.f?.isSel ? (
                                <>
                                  <select
                                    data-slot="native-select"
                                    value={$val(v.f?.value)}
                                    onChange={v.f?.set}
                                    aria-invalid={v.f?.inv}
                                    style={{
                                      height: '36px',
                                      width: '100%',
                                      borderRadius: '999px',
                                      padding: '0 14px',
                                      border: '1px solid var(--input)',
                                      background: 'var(--glass-inner)',
                                      color: 'var(--foreground)',
                                      fontFamily: 'inherit',
                                      fontSize: '14px',
                                      boxShadow: 'var(--shadow-xs)',
                                    }}
                                  >
                                    {$for(v, v.f?.opts, 'o', (v) => (
                                      <>
                                        <option value={$val(v.o?.v)}>{$t(v.o?.t)}</option>
                                      </>
                                    ))}
                                  </select>
                                </>
                              ) : null}
                              {v.f?.hasErr ? (
                                <>
                                  <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>{$t(v.f?.err)}</span>
                                </>
                              ) : null}
                            </label>
                          </>
                        ))}
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 'none',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '12px',
                        padding: '16px 24px',
                        borderTop: '1px solid var(--border)',
                        background: 'var(--muted)',
                      }}
                    >
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="ghost"
                        data-size="sm"
                        onClick={v.leCancel}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.cancelL2)}
                      </button>
                      <button
                        type="button"
                        data-slot="button"
                        data-variant="default"
                        data-size="sm"
                        onClick={v.leSave}
                        style={{ borderRadius: '999px', padding: '0 14px' }}
                      >
                        {$t(v.leSaveL)}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
            {v.isList ? (
              <>
                {' '}
                <section
                  aria-label={v.listTitle}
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
                        {$t(v.listTitle)}
                      </h1>{' '}
                      <p style={{ margin: '0', fontSize: '17px', lineHeight: '26px', color: 'rgba(255,255,255,.9)' }}>
                        {$t(v.listSub)}
                      </p>{' '}
                    </div>{' '}
                    {v.listCanOb ? (
                      <>
                        <button
                          type="button"
                          onClick={v.openNew}
                          data-slot="button"
                          data-variant="secondary"
                          style={{
                            height: '40px',
                            borderRadius: '999px',
                            padding: '0 18px',
                            gap: '8px',
                            background: '#fff',
                            color: 'var(--primary)',
                          }}
                        >
                          <Ext $c={DS.Icon} name="plus" />
                          {'Onboard client'}
                        </button>
                      </>
                    ) : null}{' '}
                  </div>{' '}
                </section>{' '}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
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
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    {' '}
                    <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                      {'Client Directory'}
                    </span>{' '}
                  </div>{' '}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '10px 12px',
                      marginBottom: '12px',
                    }}
                  >
                    <span
                      style={{
                        order: '2',
                        position: 'relative',
                        display: 'flex',
                        flex: '0 0 200px',
                        width: '200px',
                        maxWidth: '100%',
                      }}
                    >
                      <select
                        data-slot="native-select"
                        aria-label="Filter"
                        value={$val(v.tb_cl?.f)}
                        onChange={v.tb_cl?.setF}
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
                        {$for(v, v.tb_cl?.opts, 'o', (v) => (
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
                        value={$val(v.tb_cl?.q)}
                        onChange={v.tb_cl?.setQ}
                        placeholder="Client name, code or tenant"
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
                      overflow: 'hidden',
                      overflowX: 'auto',
                      border: '1px solid var(--border)',
                      borderRadius: '16px',
                      background: 'var(--background)',
                    }}
                  >
                    {' '}
                    <div style={{ overflowX: 'auto', scrollbarWidth: 'thin' }}>
                      <table data-slot="table" style={{ minWidth: '1240px' }}>
                        {' '}
                        <thead data-slot="table-header">
                          <tr data-slot="table-row">
                            {$for(v, v.listCols, 'c', (v) => (
                              <>
                                <th
                                  data-slot="table-head"
                                  style={$css(`padding:0 16px;white-space:nowrap;text-align:${v.c?.al ?? ''}`)}
                                >
                                  {$t(v.c?.t)}
                                </th>
                              </>
                            ))}
                          </tr>
                        </thead>{' '}
                        <tbody data-slot="table-body">
                          {' '}
                          {$for(v, v.listRows, 'r', (v) => (
                            <>
                              {' '}
                              <tr
                                data-slot="table-row"
                                onClick={v.r?.open}
                                onKeyDown={v.r?.key}
                                tabindex="0"
                                title={v.r?.hint}
                                style={{ cursor: 'pointer' }}
                              >
                                {' '}
                                <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span
                                      aria-hidden="true"
                                      style={$css(
                                        `width:36px;height:36px;flex:none;box-sizing:border-box;border-radius:10px;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;background-color:${v.r?.logoBgColor ?? ''};background-image:${v.r?.logoBg ?? ''};background-size:70%;background-position:center;background-repeat:no-repeat;color:var(--purple-800)`,
                                      )}
                                    >
                                      {$t(v.r?.logoText)}
                                    </span>
                                    <div
                                      style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}
                                    >
                                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.r?.name)}</span>
                                      <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                        {$t(v.r?.code)}
                                      </span>
                                    </div>
                                  </div>
                                </td>{' '}
                                <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                  {$t(v.r?.type)}
                                </td>{' '}
                                <td
                                  data-slot="table-cell"
                                  style={{ padding: '12px 16px', color: 'var(--muted-foreground)' }}
                                >
                                  {$t(v.r?.tenant)}
                                </td>{' '}
                                <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                  <span
                                    style={$css(
                                      `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.r?.bg ?? ''};color:${v.r?.fg ?? ''};border:1px solid ${v.r?.bd ?? ''}`,
                                    )}
                                  >
                                    <span
                                      style={$css(
                                        `width:6px;height:6px;border-radius:999px;background:${v.r?.dot ?? ''}`,
                                      )}
                                    />
                                    {$t(v.r?.status)}
                                  </span>
                                </td>{' '}
                                <td
                                  data-slot="table-cell"
                                  style={{
                                    padding: '12px 16px',
                                    textAlign: 'right',
                                    fontVariantNumeric: 'tabular-nums',
                                  }}
                                >
                                  {$t(v.r?.ready)}
                                </td>{' '}
                                <td
                                  data-slot="table-cell"
                                  style={{ padding: '12px 16px', color: 'var(--muted-foreground)' }}
                                >
                                  {$t(v.r?.admin)}
                                </td>{' '}
                                <td
                                  data-slot="table-cell"
                                  style={{
                                    padding: '12px 16px',
                                    textAlign: 'right',
                                    fontVariantNumeric: 'tabular-nums',
                                  }}
                                >
                                  {$t(v.r?.le)}
                                </td>{' '}
                                <td
                                  data-slot="table-cell"
                                  style={{
                                    padding: '12px 16px',
                                    textAlign: 'right',
                                    fontVariantNumeric: 'tabular-nums',
                                  }}
                                >
                                  {$t(v.r?.contracts)}
                                </td>{' '}
                                <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                  <div
                                    style={{ display: 'flex', flexWrap: 'nowrap', alignItems: 'center', gap: '6px' }}
                                  >
                                    {$for(v, v.r?.capShow, 'k', (v) => (
                                      <>
                                        <span
                                          style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            height: '24px',
                                            padding: '0 8px',
                                            borderRadius: '999px',
                                            background: 'var(--muted)',
                                            fontFamily: 'var(--font-sans)',
                                            fontSize: '11px',
                                            whiteSpace: 'nowrap',
                                          }}
                                        >
                                          {$t(v.k)}
                                        </span>
                                      </>
                                    ))}
                                    {v.r?.hasMore ? (
                                      <>
                                        <span
                                          title={v.r?.capAll}
                                          aria-label={v.r?.capAll}
                                          style={{
                                            fontSize: '12px',
                                            fontWeight: '500',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.r?.more)}
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                </td>{' '}
                              </tr>{' '}
                            </>
                          ))}{' '}
                        </tbody>{' '}
                      </table>
                    </div>
                    {v.tb_cl?.pg?.show ? (
                      <>
                        <div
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
                            {$t(v.tb_cl?.pg?.range)}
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
                                  onClick={v.tb_cl?.pg?.prev}
                                  disabled={v.tb_cl?.pg?.prevDis}
                                  aria-label="Go to previous page"
                                  style={$css(
                                    `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_cl?.pg?.prevOp ?? ''}`,
                                  )}
                                  className={$cx(undefined, P0)}
                                >
                                  <Ext $c={DS.Icon} name="chevron-left" />
                                  <span>{'Previous'}</span>
                                </button>
                              </li>
                              {$for(v, v.tb_cl?.pg?.items, 'it', (v) => (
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
                                  onClick={v.tb_cl?.pg?.next}
                                  disabled={v.tb_cl?.pg?.nextDis}
                                  aria-label="Go to next page"
                                  style={$css(
                                    `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_cl?.pg?.nextOp ?? ''}`,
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
                    {v.tb_cl?.empty ? (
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
                    ) : null}{' '}
                    {v.listEmpty ? (
                      <>
                        <div
                          style={{
                            padding: '28px 16px',
                            textAlign: 'center',
                            fontSize: '14px',
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {$t(v.listEmptyText)}
                        </div>
                      </>
                    ) : null}{' '}
                  </div>{' '}
                </div>
              </>
            ) : null}
            {v.isDetail ? (
              <>
                {' '}
                <div
                  data-nav-row=""
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '8px 0',
                    alignSelf: 'stretch',
                  }}
                >
                  <nav aria-label="Breadcrumb" style={{ flex: '0 1 auto', minWidth: '0' }}>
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
                          onClick={v.backToList}
                          style={{
                            padding: '0',
                            border: 'none',
                            background: 'none',
                            font: 'inherit',
                            color: 'var(--muted-foreground)',
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                          className={$cx(undefined, P1)}
                        >
                          {$t(v.crumbBack)}
                        </button>
                      </li>
                      <li style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: '0' }}>
                        <span aria-hidden="true" style={{ display: 'flex' }}>
                          <Ext $c={DS.Icon} name="chevron-right" />
                        </span>
                        <span
                          aria-current="page"
                          title={v.name}
                          style={{
                            fontWeight: '500',
                            color: 'var(--foreground)',
                            whiteSpace: 'nowrap',
                            maxWidth: '320px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {$t(v.name)}
                        </span>
                      </li>
                    </ol>
                  </nav>
                </div>{' '}
                <section
                  aria-label={v.name}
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
                      flexDirection: 'column',
                      gap: '14px',
                      padding: '28px 36px',
                    }}
                  >
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        gap: '16px 32px',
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
                        {v.navCan ? (
                          <>
                            <div style={{ display: 'flex', marginBottom: '12px' }}>
                              <button
                                type="button"
                                data-nav-back=""
                                aria-label={v.navBackL}
                                onClick={v.navBackFn}
                                style={{
                                  height: '40px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '0 18px 0 10px',
                                  borderRadius: '999px',
                                  border: '1px solid rgba(255,255,255,.28)',
                                  background: 'rgba(255,255,255,.14)',
                                  color: '#fff',
                                  font: 'inherit',
                                  fontSize: '13px',
                                  fontWeight: '500',
                                  whiteSpace: 'nowrap',
                                  cursor: 'pointer',
                                  WebkitBackdropFilter: 'blur(8px)',
                                  backdropFilter: 'blur(8px)',
                                }}
                              >
                                <Ext $c={DS.Icon} name="arrow-left" />
                                {$t(v.navBackL)}
                              </button>
                            </div>
                          </>
                        ) : null}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: '0' }}>
                          {' '}
                          {v.hasLogo ? (
                            <>
                              <span
                                role="img"
                                aria-label={v.name}
                                style={$css(
                                  `width:56px;height:56px;flex:none;box-sizing:border-box;padding:8px;border-radius:18px;background-color:#fff;background-image:${v.logoBg ?? ''};background-size:contain;background-repeat:no-repeat;background-position:center;background-origin:content-box`,
                                )}
                              />
                            </>
                          ) : null}{' '}
                          {v.noLogo ? (
                            <>
                              <span
                                aria-hidden="true"
                                style={$css(
                                  `width:56px;height:56px;flex:none;border-radius:18px;display:flex;align-items:center;justify-content:center;background:${v.tile ?? ''};color:#fff;font-size:19px;font-weight:600;letter-spacing:-0.02em`,
                                )}
                              >
                                {$t(v.initials)}
                              </span>
                            </>
                          ) : null}{' '}
                          <h1
                            style={{
                              flex: '1',
                              minWidth: '0',
                              margin: '0',
                              fontSize: '44px',
                              lineHeight: '52px',
                              fontWeight: '600',
                              letterSpacing: '-0.035em',
                              color: '#fff',
                            }}
                          >
                            {$t(v.name)}
                          </h1>{' '}
                        </div>{' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                          {' '}
                          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,.85)' }}>{'Lifecycle'}</span>{' '}
                          <span
                            style={$css(
                              `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.lc?.bg ?? ''};color:${v.lc?.fg ?? ''};border:1px solid ${v.lc?.bd ?? ''}`,
                            )}
                          >
                            <span
                              style={$css(`width:6px;height:6px;border-radius:999px;background:${v.lc?.dot ?? ''}`)}
                            />
                            {$t(v.lc?.text)}
                          </span>{' '}
                          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,.85)', marginLeft: '6px' }}>
                            {'Readiness'}
                          </span>{' '}
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              height: '24px',
                              padding: '0 10px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: '600',
                              fontVariantNumeric: 'tabular-nums',
                              background: 'var(--status-info-bg)',
                              color: 'var(--status-info-fg)',
                              border: '1px solid var(--status-info-border)',
                            }}
                          >
                            {$t(v.readyPct)}
                          </span>{' '}
                          {v.isRO ? (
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
                                  background: 'rgba(255,255,255,.18)',
                                  color: '#fff',
                                  border: '1px solid rgba(255,255,255,.35)',
                                }}
                              >
                                <Ext $c={DS.Icon} name="eye" />
                                {$t(v.roLabel)}
                              </span>
                            </>
                          ) : null}{' '}
                          {v.isDefault ? (
                            <>
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  height: '24px',
                                  padding: '0 10px',
                                  borderRadius: '999px',
                                  fontSize: '12px',
                                  fontWeight: '500',
                                  background: 'rgba(255,255,255,.18)',
                                  color: '#fff',
                                  border: '1px solid rgba(255,255,255,.35)',
                                }}
                              >
                                {$t(v.defaultLabel)}
                              </span>
                            </>
                          ) : null}{' '}
                        </div>{' '}
                      </div>{' '}
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        {' '}
                        {v.canContinue ? (
                          <>
                            <button
                              type="button"
                              onClick={v.openOb}
                              data-slot="button"
                              data-variant="secondary"
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 18px',
                                gap: '8px',
                                textDecoration: 'none',
                                background: '#fff',
                                border: '0',
                                color: 'var(--primary)',
                                fontWeight: '500',
                              }}
                            >
                              {$t(v.continueLabel)}
                              <Ext $c={DS.Icon} name="arrow-right" />
                            </button>
                          </>
                        ) : null}{' '}
                        {v.canSuspend ? (
                          <>
                            <button
                              data-slot="button"
                              data-variant="secondary"
                              onClick={v.askSuspend}
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 18px',
                                gap: '8px',
                                textDecoration: 'none',
                                background: '#fff',
                                border: '0',
                                color: 'var(--destructive)',
                              }}
                            >
                              {'Suspend'}
                            </button>
                          </>
                        ) : null}{' '}
                        {v.canReactivate ? (
                          <>
                            <button
                              data-slot="button"
                              data-variant="secondary"
                              onClick={v.askReactivate}
                              style={{
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 18px',
                                gap: '8px',
                                textDecoration: 'none',
                                background: '#fff',
                                border: '0',
                                color: 'var(--primary)',
                              }}
                            >
                              {'Reactivate'}
                            </button>
                          </>
                        ) : null}{' '}
                      </div>{' '}
                    </div>{' '}
                  </div>{' '}
                </section>{' '}
                {v.confirmOpen ? (
                  <>
                    {' '}
                    <div
                      data-slot="alert-dialog-overlay"
                      onClick={v.confirmCancel}
                      style={{
                        position: 'fixed',
                        inset: '0',
                        zIndex: '80',
                        background: 'rgba(0,0,0,.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '24px',
                      }}
                    >
                      {' '}
                      <div
                        data-size="default"
                        data-inline=""
                        data-slot="alert-dialog-content"
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="cl-cf-title"
                        onClick={v.stop}
                        style={{
                          width: '100%',
                          maxWidth: '460px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
                          padding: '24px',
                          borderRadius: '22px',
                          background: 'var(--popover)',
                          color: 'var(--popover-foreground)',
                          border: '1px solid var(--border)',
                          boxShadow: 'var(--shadow-lg)',
                        }}
                      >
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {' '}
                          <span id="cl-cf-title" style={{ fontSize: '18px', lineHeight: '24px', fontWeight: '600' }}>
                            {$t(v.confirmTitle)}
                          </span>{' '}
                          <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                            {$t(v.confirmText)}
                          </span>{' '}
                        </div>{' '}
                        {v.needReason ? (
                          <>
                            {' '}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              {' '}
                              <Ext $c={DS.Label}>
                                {[
                                  <Fragment key={0}>{$t(v.reasonLabel)}</Fragment>,
                                  <span key={1} style={{ color: 'var(--destructive)' }}>
                                    {'*'}
                                  </span>,
                                ]}
                              </Ext>{' '}
                              <textarea
                                data-slot="textarea"
                                value={$val(v.reason)}
                                onChange={v.onReason}
                                placeholder={v.reasonPh}
                                aria-invalid={v.reasonInvalid}
                                rows="3"
                                style={{ borderRadius: '16px', padding: '10px 14px', fontFamily: 'inherit' }}
                              />{' '}
                              {v.hasReasonErr ? (
                                <>
                                  <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>
                                    {$t(v.reasonErr)}
                                  </span>
                                </>
                              ) : null}{' '}
                            </div>{' '}
                          </>
                        ) : null}{' '}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                          {' '}
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="outline"
                            onClick={v.confirmCancel}
                            style={{
                              height: '36px',
                              padding: '0 18px',
                              borderRadius: '999px',
                              fontSize: '14px',
                              fontWeight: '500',
                            }}
                          >
                            {$t(v.cancelLabel)}
                          </button>{' '}
                          <button
                            type="button"
                            data-slot="button"
                            data-variant={v.confirmVariant}
                            onClick={v.confirmOk}
                            style={{
                              height: '36px',
                              padding: '0 18px',
                              borderRadius: '999px',
                              fontSize: '14px',
                              fontWeight: '500',
                            }}
                          >
                            {$t(v.confirmOkLabel)}
                          </button>{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                <div
                  data-variant="line"
                  data-slot="tabs-list"
                  role="tablist"
                  data-ub-tabs=""
                  aria-label="Sections"
                  style={{
                    alignSelf: 'stretch',
                    width: '100%',
                    flex: 'none',
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'stretch',
                    height: 'auto',
                    borderRadius: '0',
                    gap: '4px',
                    padding: '0',
                    borderBottom: '1px solid var(--border)',
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    scrollbarWidth: 'none',
                    maxWidth: '100%',
                    boxSizing: 'border-box',
                  }}
                >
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
                          `flex:none;height:44px;padding:0 14px;border:none;white-space:nowrap;border-bottom:2px solid ${v.t?.bd ?? ''};background:transparent;cursor:pointer;font-size:15px;font-weight:${v.t?.fw ?? ''};color:${v.t?.fg ?? ''};display:inline-flex;align-items:center;gap:8px`,
                        )}
                      >
                        {$t(v.t?.label)}
                        {v.t?.hasN ? (
                          <>
                            <span
                              style={{
                                minWidth: '20px',
                                height: '20px',
                                padding: '0 6px',
                                boxSizing: 'border-box',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '999px',
                                fontSize: '11px',
                                fontWeight: '600',
                                background: 'var(--status-warning-bg)',
                                color: 'var(--status-warning-fg)',
                                border: '1px solid var(--status-warning-border)',
                              }}
                            >
                              {$t(v.t?.n)}
                            </span>
                          </>
                        ) : null}
                      </button>
                    </>
                  ))}
                </div>{' '}
                {v.isSuspended ? (
                  <>
                    <div
                      role="status"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'var(--status-danger-bg)',
                        color: 'var(--status-danger-fg)',
                        border: '1px solid var(--status-danger-border)',
                        fontSize: '13px',
                        lineHeight: '20px',
                      }}
                    >
                      {$t(v.suspendedText)}
                    </div>
                  </>
                ) : null}{' '}
                {v.showPendingNote ? (
                  <>
                    <div
                      role="status"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'var(--status-warning-bg)',
                        color: 'var(--status-warning-fg)',
                        border: '1px solid var(--status-warning-border)',
                        fontSize: '13px',
                        lineHeight: '20px',
                      }}
                    >
                      {$t(v.pendingText)}
                    </div>
                  </>
                ) : null}{' '}
                {v.tOv ? (
                  <>
                    {' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {' '}
                      <section
                        aria-label="Identity"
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
                            <Ext $c={DS.Icon} name="info" />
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
                            {'Identity'}
                          </span>
                        </div>
                        <dl
                          style={{
                            margin: '0',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                            gap: '16px 24px',
                          }}
                        >
                          {$for(v, v.identity, 'r', (v) => (
                            <>
                              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <dt style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.r?.k)}
                                </dt>
                                <dd
                                  style={{
                                    margin: '0',
                                    fontSize: '14px',
                                    lineHeight: '20px',
                                    fontWeight: '500',
                                    overflowWrap: 'anywhere',
                                  }}
                                >
                                  {$t(v.r?.v)}
                                </dd>
                              </div>
                            </>
                          ))}
                        </dl>
                      </section>{' '}
                      {v.hasPr ? (
                        <>
                          <section
                            aria-label="Card products"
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
                                <Ext $c={DS.Icon} name="credit-card" />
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
                                {'Card products'}
                              </span>
                            </div>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))',
                                gap: '16px 24px',
                              }}
                            >
                              {$for(v, v.prRows, 'j', (v) => (
                                <>
                                  <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '14px', lineHeight: '20px', fontWeight: '500' }}>
                                      {$t(v.j?.name)}
                                    </span>
                                    <span
                                      style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                                    >
                                      <>
                                        {$t(v.j?.tiers)}
                                        {' · BIN '}
                                        {$t(v.j?.bin)}
                                      </>
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>
                          </section>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tLegal ? (
                  <>
                    {' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {' '}
                      <section
                        aria-label="Legal entities"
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
                            data-tip-title=""
                            style={{
                              flex: '1',
                              minWidth: '0',
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '10px',
                              fontSize: '16px',
                              lineHeight: '24px',
                              fontWeight: '600',
                            }}
                          >
                            {'Legal entities'}
                          </span>
                          {v.leCanAdd ? (
                            <>
                              <button
                                type="button"
                                data-slot="button"
                                data-variant="default"
                                data-size="sm"
                                onClick={v.leAdd}
                                style={{ borderRadius: '999px', padding: '0 14px', gap: '6px' }}
                              >
                                <Ext $c={DS.Icon} name="plus" />
                                {$t(v.leAddL)}
                              </button>
                            </>
                          ) : null}
                        </div>
                        {v.hasLe ? (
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
                              <table data-slot="table" style={{ minWidth: '820px' }}>
                                <thead data-slot="table-header">
                                  <tr data-slot="table-row">
                                    {$for(v, v.leCols, 'c', (v) => (
                                      <>
                                        <th data-slot="table-head" style={{ padding: '0 16px', whiteSpace: 'nowrap' }}>
                                          {$t(v.c)}
                                        </th>
                                      </>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.leRows, 'e', (v) => (
                                    <>
                                      <tr data-slot="table-row">
                                        <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span
                                              style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                alignItems: 'center',
                                                gap: '8px',
                                                fontSize: '14px',
                                                fontWeight: '500',
                                              }}
                                            >
                                              {$t(v.e?.name)}
                                              {v.e?.primary ? (
                                                <>
                                                  <span
                                                    style={{
                                                      display: 'inline-flex',
                                                      alignItems: 'center',
                                                      height: '20px',
                                                      padding: '0 8px',
                                                      borderRadius: '999px',
                                                      fontSize: '11px',
                                                      fontWeight: '600',
                                                      background: 'var(--status-info-bg)',
                                                      color: 'var(--status-info-fg)',
                                                      border: '1px solid var(--status-info-border)',
                                                    }}
                                                  >
                                                    {$t(v.e?.primaryLabel)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                color: 'var(--muted-foreground)',
                                                fontFamily: 'var(--font-mono)',
                                              }}
                                            >
                                              {$t(v.e?.id)}
                                            </span>
                                          </div>
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 16px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '13px',
                                          }}
                                        >
                                          {$t(v.e?.tax)}
                                        </td>
                                        <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span>{$t(v.e?.addr)}</span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              <>
                                                {$t(v.e?.country)}
                                                {' · '}
                                                {$t(v.e?.cur)}
                                              </>
                                            </span>
                                          </div>
                                        </td>
                                        <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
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
                                                `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.e?.st?.bg ?? ''};color:${v.e?.st?.fg ?? ''};border:1px solid ${v.e?.st?.bd ?? ''}`,
                                              )}
                                            >
                                              <span
                                                style={$css(
                                                  `width:6px;height:6px;border-radius:999px;background:${v.e?.st?.dot ?? ''}`,
                                                )}
                                              />
                                              {$t(v.e?.st?.text)}
                                            </span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {$t(v.e?.refs)}
                                            </span>
                                          </div>
                                        </td>
                                        <td data-slot="table-cell" style={{ padding: '12px 16px', textAlign: 'right' }}>
                                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                                            {v.e?.canVerify ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="outline"
                                                  data-size="sm"
                                                  onClick={v.e?.verify}
                                                  style={{ borderRadius: '999px', padding: '0 14px' }}
                                                >
                                                  {$t(v.e?.verifyL)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.e?.canDeact ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="outline"
                                                  data-size="sm"
                                                  onClick={v.e?.deact}
                                                  style={{ borderRadius: '999px', padding: '0 14px' }}
                                                >
                                                  {$t(v.e?.deactL)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.e?.canReact ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="outline"
                                                  data-size="sm"
                                                  onClick={v.e?.react}
                                                  style={{ borderRadius: '999px', padding: '0 14px' }}
                                                >
                                                  {$t(v.e?.reactL)}
                                                </button>
                                              </>
                                            ) : null}
                                            {v.e?.canRemove ? (
                                              <>
                                                <button
                                                  type="button"
                                                  data-slot="button"
                                                  data-variant="outline"
                                                  data-size="sm"
                                                  onClick={v.e?.remove}
                                                  style={{
                                                    borderRadius: '999px',
                                                    padding: '0 14px',
                                                    color: 'var(--destructive)',
                                                  }}
                                                >
                                                  {$t(v.e?.removeL)}
                                                </button>
                                              </>
                                            ) : null}
                                          </div>
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </>
                        ) : null}
                        {v.noLe ? (
                          <>
                            <div
                              style={{
                                padding: '28px 16px',
                                border: '1px dashed var(--border)',
                                borderRadius: '16px',
                                textAlign: 'center',
                                fontSize: '14px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {$t(v.leEmpty)}
                            </div>
                          </>
                        ) : null}
                        <span data-as-tip="" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                          {$t(v.leLock)}
                        </span>
                      </section>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tCon ? (
                  <>
                    {' '}
                    <section
                      aria-label="Contracts"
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
                          data-tip-title=""
                          style={{
                            flex: '1',
                            minWidth: '0',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '16px',
                            lineHeight: '24px',
                            fontWeight: '600',
                          }}
                        >
                          {'Contracts'}
                        </span>
                        {v.ctCanAdd ? (
                          <>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="default"
                              data-size="sm"
                              onClick={v.ctAdd}
                              style={{ borderRadius: '999px', padding: '0 14px', gap: '6px' }}
                            >
                              <Ext $c={DS.Icon} name="plus" />
                              {$t(v.ctAddL)}
                            </button>
                          </>
                        ) : null}
                      </div>
                      <span
                        data-as-tip=""
                        style={{
                          fontSize: '13px',
                          lineHeight: '20px',
                          color: 'var(--muted-foreground)',
                          marginTop: '-8px',
                        }}
                      >
                        {$t(v.ctNote)}
                      </span>
                      {v.hasCt ? (
                        <>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {$for(v, v.ctRows, 'c', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '14px',
                                    padding: '18px 20px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    minWidth: '0',
                                  }}
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'flex-start',
                                      justifyContent: 'space-between',
                                      gap: '12px 24px',
                                    }}
                                  >
                                    <div
                                      style={{
                                        flex: '1 1 320px',
                                        minWidth: '0',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '4px',
                                      }}
                                    >
                                      <span
                                        style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}
                                      >
                                        <span
                                          style={{
                                            fontSize: '15px',
                                            lineHeight: '22px',
                                            fontWeight: '600',
                                            fontFamily: 'var(--font-mono)',
                                          }}
                                        >
                                          {$t(v.c?.number)}
                                        </span>
                                        <span
                                          style={$css(
                                            `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.c?.st?.bg ?? ''};color:${v.c?.st?.fg ?? ''};border:1px solid ${v.c?.st?.bd ?? ''}`,
                                          )}
                                        >
                                          <span
                                            style={$css(
                                              `width:6px;height:6px;border-radius:999px;background:${v.c?.st?.dot ?? ''}`,
                                            )}
                                          />
                                          {$t(v.c?.st?.text)}
                                        </span>
                                      </span>
                                      <span style={{ fontSize: '14px', lineHeight: '20px' }}>{$t(v.c?.name)}</span>
                                      <span
                                        style={{
                                          fontSize: '13px',
                                          lineHeight: '20px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.c?.meta)}
                                      </span>
                                    </div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        alignItems: 'flex-start',
                                        gap: '12px 28px',
                                      }}
                                    >
                                      {$for(v, v.c?.kv, 'r', (v) => (
                                        <>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span
                                              style={{
                                                fontSize: '12px',
                                                lineHeight: '16px',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {$t(v.r?.k)}
                                            </span>
                                            <span
                                              style={{
                                                fontSize: '14px',
                                                lineHeight: '20px',
                                                fontWeight: '500',
                                                fontVariantNumeric: 'tabular-nums',
                                              }}
                                            >
                                              {$t(v.r?.v)}
                                            </span>
                                          </div>
                                        </>
                                      ))}
                                      {v.c?.canManage ? (
                                        <>
                                          <div style={{ position: 'relative' }}>
                                            <button
                                              type="button"
                                              data-slot="button"
                                              data-variant="outline"
                                              aria-haspopup="menu"
                                              aria-expanded={v.c?.menuOpen}
                                              onClick={v.c?.toggleMenu}
                                              style={{
                                                height: '40px',
                                                borderRadius: '999px',
                                                padding: '0 14px 0 18px',
                                                gap: '6px',
                                              }}
                                            >
                                              {$t(v.c?.actsL)}
                                              <Ext $c={DS.Icon} name="chevron-down" />
                                            </button>
                                            {v.c?.menuOpen ? (
                                              <>
                                                <div
                                                  role="menu"
                                                  style={{
                                                    position: 'absolute',
                                                    right: '0',
                                                    top: 'calc(100% + 6px)',
                                                    zIndex: '40',
                                                    minWidth: '232px',
                                                    padding: '6px',
                                                    borderRadius: '16px',
                                                    border: '1px solid var(--border)',
                                                    background: 'var(--popover, var(--card))',
                                                    boxShadow: '0 16px 40px rgba(15,10,40,.18)',
                                                  }}
                                                >
                                                  {v.c?.canActivate ? (
                                                    <>
                                                      <button
                                                        type="button"
                                                        role="menuitem"
                                                        onClick={v.c?.activate}
                                                        style={{
                                                          display: 'flex',
                                                          alignItems: 'center',
                                                          gap: '10px',
                                                          width: '100%',
                                                          padding: '10px 12px',
                                                          border: 'none',
                                                          borderRadius: '10px',
                                                          background: 'transparent',
                                                          font: 'inherit',
                                                          fontSize: '14px',
                                                          fontWeight: '600',
                                                          textAlign: 'left',
                                                          cursor: 'pointer',
                                                          color: 'var(--primary)',
                                                        }}
                                                      >
                                                        <Ext $c={DS.Icon} name="circle-check" />
                                                        {$t(v.c?.activateL)}
                                                      </button>
                                                      <div
                                                        style={{
                                                          height: '1px',
                                                          background: 'var(--border)',
                                                          margin: '6px 4px',
                                                        }}
                                                      />
                                                    </>
                                                  ) : null}
                                                  <button
                                                    type="button"
                                                    role="menuitem"
                                                    onClick={v.c?.actUp}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      width: '100%',
                                                      padding: '10px 12px',
                                                      border: 'none',
                                                      borderRadius: '10px',
                                                      background: 'transparent',
                                                      font: 'inherit',
                                                      fontSize: '14px',
                                                      textAlign: 'left',
                                                      cursor: 'pointer',
                                                      color: 'var(--foreground)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="upload" />
                                                    {$t(v.menuItemsL?.up)}
                                                  </button>
                                                  <button
                                                    type="button"
                                                    role="menuitem"
                                                    onClick={v.c?.actRn}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      width: '100%',
                                                      padding: '10px 12px',
                                                      border: 'none',
                                                      borderRadius: '10px',
                                                      background: 'transparent',
                                                      font: 'inherit',
                                                      fontSize: '14px',
                                                      textAlign: 'left',
                                                      cursor: 'pointer',
                                                      color: 'var(--foreground)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="calendar" />
                                                    {$t(v.menuItemsL?.rn)}
                                                  </button>
                                                  <button
                                                    type="button"
                                                    role="menuitem"
                                                    onClick={v.c?.actAm}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      width: '100%',
                                                      padding: '10px 12px',
                                                      border: 'none',
                                                      borderRadius: '10px',
                                                      background: 'transparent',
                                                      font: 'inherit',
                                                      fontSize: '14px',
                                                      textAlign: 'left',
                                                      cursor: 'pointer',
                                                      color: 'var(--foreground)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="file-text" />
                                                    {$t(v.menuItemsL?.am)}
                                                  </button>
                                                  <div
                                                    style={{
                                                      height: '1px',
                                                      background: 'var(--border)',
                                                      margin: '6px 4px',
                                                    }}
                                                  />
                                                  <button
                                                    type="button"
                                                    role="menuitem"
                                                    onClick={v.c?.actTerm}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      width: '100%',
                                                      padding: '10px 12px',
                                                      border: 'none',
                                                      borderRadius: '10px',
                                                      background: 'transparent',
                                                      font: 'inherit',
                                                      fontSize: '14px',
                                                      textAlign: 'left',
                                                      cursor: 'pointer',
                                                      color: 'var(--destructive)',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="x" />
                                                    {$t(v.menuItemsL?.term)}
                                                  </button>
                                                </div>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </div>
                                  <div style={{ overflowX: 'auto', padding: '4px 0 12px', scrollbarWidth: 'none' }}>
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
                                      {$for(v, v.c?.stages, 'g', (v) => (
                                        <>
                                          <li
                                            data-slot="stepper-item"
                                            data-state={v.g?.state}
                                            style={$css(
                                              `display:flex;align-items:center;gap:12px;min-width:0;flex:${v.g?.flex ?? ''}`,
                                            )}
                                          >
                                            <span
                                              data-slot="stepper-trigger"
                                              aria-current={v.g?.cur}
                                              style={{
                                                flex: 'none',
                                                whiteSpace: 'nowrap',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                              }}
                                            >
                                              <span data-slot="stepper-indicator">
                                                {v.g?.done ? (
                                                  <>
                                                    <Ext $c={DS.Icon} name="check" />
                                                  </>
                                                ) : null}
                                                {v.g?.notDone ? <>{$t(v.g?.n)}</> : null}
                                              </span>
                                              <span data-slot="stepper-title">{$t(v.g?.name)}</span>
                                            </span>
                                            {v.g?.hasSep ? (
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
                                  <span
                                    style={{
                                      display: 'flex',
                                      flexWrap: 'wrap',
                                      alignItems: 'center',
                                      gap: '6px',
                                      fontSize: '13px',
                                      color: 'var(--muted-foreground)',
                                      minWidth: '0',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="file-text" />
                                    {v.c?.noDoc ? <>{$t(v.c?.doc)}</> : null}
                                    {v.c?.hasDoc ? (
                                      <>
                                        {$t(v.c?.docLbl)}
                                        <button
                                          type="button"
                                          onClick={v.c?.viewDoc}
                                          title={v.c?.viewDocL}
                                          style={{
                                            border: 'none',
                                            background: 'transparent',
                                            padding: '0',
                                            font: 'inherit',
                                            fontSize: '13px',
                                            fontWeight: '500',
                                            color: 'var(--primary)',
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                            textUnderlineOffset: '2px',
                                            textAlign: 'left',
                                            overflowWrap: 'anywhere',
                                            wordBreak: 'break-all',
                                          }}
                                        >
                                          {$t(v.c?.docFile)}
                                        </button>
                                        {$t(v.c?.docWhen)}
                                      </>
                                    ) : null}
                                  </span>
                                  {v.c?.hasAmends ? (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '4px',
                                          paddingLeft: '12px',
                                          borderLeft: '2px solid var(--border)',
                                        }}
                                      >
                                        {$for(v, v.c?.amends, 'a', (v) => (
                                          <>
                                            <span
                                              style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                alignItems: 'center',
                                                gap: '6px',
                                                fontSize: '13px',
                                              }}
                                            >
                                              <Ext $c={DS.Icon} name="file-text" />
                                              <b style={{ fontWeight: '600', overflowWrap: 'anywhere' }}>
                                                {$t(v.a?.t)}
                                              </b>
                                              <span style={{ color: 'var(--muted-foreground)' }}>
                                                <>
                                                  {'· '}
                                                  {$t(v.a?.at)}
                                                </>
                                              </span>
                                              <button
                                                type="button"
                                                onClick={v.a?.view}
                                                style={{
                                                  border: 'none',
                                                  background: 'transparent',
                                                  padding: '0 4px',
                                                  font: 'inherit',
                                                  fontSize: '13px',
                                                  fontWeight: '500',
                                                  color: 'var(--primary)',
                                                  cursor: 'pointer',
                                                  textDecoration: 'underline',
                                                  textUnderlineOffset: '2px',
                                                }}
                                              >
                                                {$t(v.a?.viewL)}
                                              </button>
                                            </span>
                                          </>
                                        ))}
                                      </div>
                                    </>
                                  ) : null}
                                </div>
                              </>
                            ))}
                          </div>
                        </>
                      ) : null}
                      {v.noCt ? (
                        <>
                          <div
                            style={{
                              padding: '28px 16px',
                              border: '1px dashed var(--border)',
                              borderRadius: '16px',
                              textAlign: 'center',
                              fontSize: '14px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {$t(v.ctEmpty)}
                          </div>
                        </>
                      ) : null}
                    </section>{' '}
                  </>
                ) : null}{' '}
                {v.tFin ? (
                  <>
                    {' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {' '}
                      <section
                        aria-label="Finance profile"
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
                            data-tip-title=""
                            style={{
                              flex: '1',
                              minWidth: '0',
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '10px',
                              fontSize: '16px',
                              lineHeight: '24px',
                              fontWeight: '600',
                            }}
                          >
                            {'Finance profile'}
                            <span
                              style={$css(
                                `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.finSt?.bg ?? ''};color:${v.finSt?.fg ?? ''};border:1px solid ${v.finSt?.bd ?? ''}`,
                              )}
                            >
                              <span
                                style={$css(
                                  `width:6px;height:6px;border-radius:999px;background:${v.finSt?.dot ?? ''}`,
                                )}
                              />
                              {$t(v.finSt?.text)}
                            </span>
                          </span>
                          <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                            {$t(v.finApprover)}
                          </span>
                          {v.finCanEdit ? (
                            <>
                              <button
                                type="button"
                                data-slot="button"
                                data-variant="default"
                                data-size="sm"
                                onClick={v.finEdit}
                                style={{ borderRadius: '999px', padding: '0 14px' }}
                              >
                                {$t(v.finEditL)}
                              </button>
                            </>
                          ) : null}
                        </div>
                        <div style={{ overflowX: 'auto', padding: '4px 0 12px', scrollbarWidth: 'none' }}>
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
                            {$for(v, v.finStages, 'g', (v) => (
                              <>
                                <li
                                  data-slot="stepper-item"
                                  data-state={v.g?.state}
                                  style={$css(
                                    `display:flex;align-items:center;gap:12px;min-width:0;flex:${v.g?.flex ?? ''}`,
                                  )}
                                >
                                  <span
                                    data-slot="stepper-trigger"
                                    aria-current={v.g?.cur}
                                    style={{
                                      flex: 'none',
                                      whiteSpace: 'nowrap',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '8px',
                                    }}
                                  >
                                    <span data-slot="stepper-indicator">
                                      {v.g?.done ? (
                                        <>
                                          <Ext $c={DS.Icon} name="check" />
                                        </>
                                      ) : null}
                                      {v.g?.notDone ? <>{$t(v.g?.n)}</> : null}
                                    </span>
                                    <span data-slot="stepper-title">{$t(v.g?.name)}</span>
                                  </span>
                                  {v.g?.hasSep ? (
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
                        {v.finView ? (
                          <>
                            <dl
                              style={{
                                margin: '0',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4,minmax(0,1fr))',
                                gap: '16px 24px',
                              }}
                            >
                              {$for(v, v.finKv, 'r', (v) => (
                                <>
                                  <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <dt
                                      style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.r?.k)}
                                    </dt>
                                    <dd
                                      style={$css(
                                        `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;color:${v.r?.fg ?? ''}`,
                                      )}
                                    >
                                      {$t(v.r?.v)}
                                    </dd>
                                  </div>
                                </>
                              ))}
                            </dl>
                          </>
                        ) : null}
                        <span
                          data-as-tip=""
                          style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                        >
                          {$t(v.finNote)}
                        </span>
                      </section>{' '}
                      <section
                        aria-label={'Wallet & Budget'}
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
                            data-tip-title=""
                            style={{
                              flex: '1',
                              minWidth: '0',
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '10px',
                              fontSize: '16px',
                              lineHeight: '24px',
                              fontWeight: '600',
                            }}
                          >
                            {'Wallet & Budget'}
                          </span>
                        </div>
                        {v.hasBa ? (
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
                              <table data-slot="table" style={{ minWidth: '720px' }}>
                                <thead data-slot="table-header">
                                  <tr data-slot="table-row">
                                    {$for(v, v.baCols, 'c', (v) => (
                                      <>
                                        <th data-slot="table-head" style={{ padding: '0 16px', whiteSpace: 'nowrap' }}>
                                          {$t(v.c)}
                                        </th>
                                      </>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody data-slot="table-body">
                                  {$for(v, v.baRows, 'b', (v) => (
                                    <>
                                      <tr data-slot="table-row">
                                        <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                            <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.b?.name)}</span>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {$t(v.b?.le)}
                                            </span>
                                          </div>
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            padding: '12px 16px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '13px',
                                          }}
                                        >
                                          {$t(v.b?.contract)}
                                        </td>
                                        <td
                                          data-slot="table-cell"
                                          style={{ padding: '12px 16px', fontVariantNumeric: 'tabular-nums' }}
                                        >
                                          <>
                                            {$t(v.b?.funded)}
                                            {' / '}
                                            {$t(v.b?.ceiling)}
                                          </>
                                        </td>
                                        <td data-slot="table-cell" style={{ padding: '12px 16px', minWidth: '180px' }}>
                                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                              {$t(v.b?.used)}
                                            </span>
                                            <div
                                              style={{
                                                height: '6px',
                                                borderRadius: '999px',
                                                background: 'var(--muted)',
                                                overflow: 'hidden',
                                              }}
                                            >
                                              <div
                                                style={$css(
                                                  `height:100%;width:${v.b?.pct ?? ''};background:var(--primary);border-radius:999px`,
                                                )}
                                              />
                                            </div>
                                          </div>
                                        </td>
                                      </tr>
                                    </>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </>
                        ) : null}
                        {v.noBa ? (
                          <>
                            <div
                              style={{
                                padding: '28px 16px',
                                border: '1px dashed var(--border)',
                                borderRadius: '16px',
                                textAlign: 'center',
                                fontSize: '14px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {$t(v.baEmpty)}
                            </div>
                          </>
                        ) : null}
                      </section>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tAdm ? (
                  <>
                    {' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {' '}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '16px',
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
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '12px',
                          }}
                        >
                          <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                            {$t(v.admTitle)}
                          </span>
                          <button
                            type="button"
                            data-slot="button"
                            data-variant="default"
                            onClick={v.cInvOpenFn}
                            style={{ height: '40px', borderRadius: '999px', padding: '0 18px', gap: '6px' }}
                          >
                            <Ext $c={DS.Icon} name="plus" />
                            {$t(v.cInvBtn)}
                          </button>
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
                          {' '}
                          <table data-slot="table" style={{ minWidth: '720px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                {$for(v, v.admCols, 'c', (v) => (
                                  <>
                                    <th data-slot="table-head" style={{ padding: '0 16px', whiteSpace: 'nowrap' }}>
                                      {$t(v.c)}
                                    </th>
                                  </>
                                ))}
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.members, 'm', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row">
                                    {' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.m?.name)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.m?.email)}
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                      {$t(v.m?.role)}
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ padding: '12px 16px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.m?.scope)}
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                      <span
                                        style={$css(
                                          `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.m?.bg ?? ''};color:${v.m?.fg ?? ''};border:1px solid ${v.m?.bd ?? ''}`,
                                        )}
                                      >
                                        <span
                                          style={$css(
                                            `width:6px;height:6px;border-radius:999px;background:${v.m?.dot ?? ''}`,
                                          )}
                                        />
                                        {$t(v.m?.status)}
                                      </span>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px', textAlign: 'right' }}>
                                      {v.m?.canAct ? (
                                        <>
                                          <button
                                            type="button"
                                            data-slot="button"
                                            data-variant="outline"
                                            data-size="sm"
                                            onClick={v.m?.act}
                                            style={{ borderRadius: '999px', padding: '0 14px' }}
                                          >
                                            {$t(v.m?.actLabel)}
                                          </button>
                                        </>
                                      ) : null}
                                    </td>{' '}
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>{' '}
                          {v.noMembers ? (
                            <>
                              <div
                                style={{
                                  padding: '28px 16px',
                                  textAlign: 'center',
                                  fontSize: '14px',
                                  color: 'var(--muted-foreground)',
                                }}
                              >
                                {$t(v.noMembersText)}
                              </div>
                            </>
                          ) : null}{' '}
                        </div>{' '}
                        <span data-as-tip="" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                          {$t(v.admNote)}
                        </span>{' '}
                      </div>{' '}
                      <section
                        aria-label="ctcTitle"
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
                            <Ext $c={DS.Icon} name="users" />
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
                            {$t(v.ctcTitle)}
                          </span>
                        </div>
                        <dl
                          style={{
                            margin: '0',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
                            gap: '16px 24px',
                          }}
                        >
                          {$for(v, v.ctcRows, 'r', (v) => (
                            <>
                              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <dt style={{ fontSize: '12px', lineHeight: '16px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.r?.k)}
                                </dt>
                                <dd
                                  style={$css(
                                    `margin:0;font-size:14px;line-height:20px;font-weight:500;overflow-wrap:anywhere;color:${v.r?.fg ?? ''}`,
                                  )}
                                >
                                  {$t(v.r?.v)}
                                </dd>
                              </div>
                            </>
                          ))}
                        </dl>
                      </section>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tCap ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                          {$t(v.capTitle)}
                        </span>
                        <span data-as-tip="" style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                          {$t(v.capNote)}
                        </span>
                      </div>{' '}
                      <div
                        data-slot="table-container"
                        style={{
                          width: '100%',
                          overflow: 'hidden',
                          overflowX: 'auto',
                          border: '1px solid var(--border)',
                          borderRadius: '16px',
                          background: 'var(--background)',
                        }}
                      >
                        {' '}
                        <div style={{ overflowX: 'auto', scrollbarWidth: 'thin' }}>
                          <table data-slot="table" style={{ minWidth: '760px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                {$for(v, v.capCols, 'c', (v) => (
                                  <>
                                    <th data-slot="table-head" style={{ padding: '0 16px', whiteSpace: 'nowrap' }}>
                                      {$t(v.c)}
                                    </th>
                                  </>
                                ))}
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.caps, 'x', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row">
                                    {' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ padding: '12px 16px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.x?.group)}
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '500' }}
                                    >
                                      {$t(v.x?.key)}
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                      {$t(v.x?.granted)}
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                      <span
                                        style={$css(
                                          `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.x?.bg ?? ''};color:${v.x?.fg ?? ''};border:1px solid ${v.x?.bd ?? ''}`,
                                        )}
                                      >
                                        <span
                                          style={$css(
                                            `width:6px;height:6px;border-radius:999px;background:${v.x?.dot ?? ''}`,
                                          )}
                                        />
                                        {$t(v.x?.state)}
                                      </span>
                                    </td>{' '}
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>
                        </div>{' '}
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tRes ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                          {'Resource Access'}
                        </span>
                        <span
                          data-as-tip=""
                          style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                        >
                          {$t(v.resNote)}
                        </span>
                      </div>{' '}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))',
                          gap: '12px',
                        }}
                      >
                        {' '}
                        {$for(v, v.resTypes, 'r', (v) => (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                padding: '16px 18px',
                                borderRadius: '20px',
                                border: '1px solid var(--border)',
                                background: 'var(--glass-inner)',
                              }}
                            >
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {$t(v.r?.label)}
                              </span>
                              <span
                                style={{
                                  fontSize: '24px',
                                  lineHeight: '30px',
                                  fontWeight: '600',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {$t(v.r?.n)}
                              </span>
                            </div>{' '}
                          </>
                        ))}{' '}
                      </div>{' '}
                      {v.hasRes ? (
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
                            <table data-slot="table" style={{ minWidth: '720px' }}>
                              <thead data-slot="table-header">
                                <tr data-slot="table-row">
                                  {$for(v, v.resCols, 'c', (v) => (
                                    <>
                                      <th data-slot="table-head" style={{ padding: '0 16px', whiteSpace: 'nowrap' }}>
                                        {$t(v.c)}
                                      </th>
                                    </>
                                  ))}
                                </tr>
                              </thead>
                              <tbody data-slot="table-body">
                                {$for(v, v.resRows, 'r', (v) => (
                                  <>
                                    <tr data-slot="table-row">
                                      <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                          <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.r?.name)}</span>
                                          <span
                                            style={{
                                              fontSize: '12px',
                                              color: 'var(--muted-foreground)',
                                              fontVariantNumeric: 'tabular-nums',
                                            }}
                                          >
                                            {$t(v.r?.id)}
                                          </span>
                                        </div>
                                      </td>
                                      <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                        {$t(v.r?.type)}
                                      </td>
                                      <td
                                        data-slot="table-cell"
                                        style={{ padding: '12px 16px', color: 'var(--muted-foreground)' }}
                                      >
                                        {$t(v.r?.src)}
                                      </td>
                                      <td
                                        data-slot="table-cell"
                                        style={{
                                          padding: '12px 16px',
                                          color: 'var(--muted-foreground)',
                                          whiteSpace: 'nowrap',
                                          fontVariantNumeric: 'tabular-nums',
                                        }}
                                      >
                                        {$t(v.r?.at)}
                                      </td>
                                      <td data-slot="table-cell" style={{ padding: '12px 16px' }}>
                                        <span
                                          style={$css(
                                            `display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:${v.r?.bg ?? ''};color:${v.r?.fg ?? ''}`,
                                          )}
                                        >
                                          {$t(v.r?.st)}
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
                      {v.resEmptyShow ? (
                        <>
                          <div
                            style={{
                              padding: '28px 16px',
                              border: '1px dashed var(--border)',
                              borderRadius: '20px',
                              textAlign: 'center',
                              fontSize: '14px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {$t(v.resEmpty)}
                          </div>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tOv ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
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
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        {' '}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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
                              <Ext $c={DS.Icon} name="list-checks" />
                            </span>
                            <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                              {$t(v.readyTitle)}
                            </span>
                          </div>
                          <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.readySub)}</span>
                        </div>{' '}
                      </div>{' '}
                      <div
                        role="progressbar"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow={v.readyNum}
                        style={{ height: '8px', borderRadius: '999px', background: 'var(--muted)', overflow: 'hidden' }}
                      >
                        <div
                          style={$css(
                            `height:100%;width:${v.readyPct ?? ''};background:var(--primary);border-radius:999px`,
                          )}
                        />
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
                        {$for(v, v.checklist, 's', (v) => (
                          <>
                            {' '}
                            <div
                              style={$css(
                                `display:flex;align-items:center;gap:12px;padding:12px 16px;border-top:${v.s?.top ?? ''}`,
                              )}
                            >
                              {' '}
                              <span
                                style={$css(
                                  `flex:none;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;font-size:12px;font-weight:600;background:${v.s?.dotBg ?? ''};color:${v.s?.dotFg ?? ''}`,
                                )}
                              >
                                {$t(v.s?.n)}
                              </span>{' '}
                              <div
                                style={{
                                  flex: '1',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '2px',
                                }}
                              >
                                <span data-tip-title="" style={{ fontSize: '14px', fontWeight: '500' }}>
                                  {$t(v.s?.title)}
                                </span>
                                <span data-as-tip="" style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.s?.desc)}
                                </span>
                              </div>{' '}
                              <span
                                style={$css(
                                  `flex:none;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.s?.bg ?? ''};color:${v.s?.fg ?? ''};border:1px solid ${v.s?.bd ?? ''}`,
                                )}
                              >
                                {$t(v.s?.state)}
                              </span>{' '}
                            </div>{' '}
                          </>
                        ))}{' '}
                      </div>{' '}
                    </div>{' '}
                  </>
                ) : null}{' '}
                {v.tLog ? (
                  <>
                    {' '}
                    <div
                      style={{
                        minWidth: '0',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '20px',
                        background: 'var(--card)',
                        border: '1px solid var(--border)',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '20px 24px 0' }}>
                        <span style={{ fontSize: '17px', lineHeight: '24px', fontWeight: '600' }}>{'Audit Log'}</span>
                        <span
                          data-info-tip="Every configuration and lifecycle change to this client: who made it, when and what it changed from and to."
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
                            flex: '0 0 200px',
                            width: '200px',
                            maxWidth: '100%',
                          }}
                        >
                          <select
                            data-slot="native-select"
                            aria-label="Filter"
                            value={$val(v.tb_clg?.f)}
                            onChange={v.tb_clg?.setF}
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
                            {$for(v, v.tb_clg?.opts, 'o', (v) => (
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
                            value={$val(v.tb_clg?.q)}
                            onChange={v.tb_clg?.setQ}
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
                            style={{ width: '100%', minWidth: '820px', borderCollapse: 'collapse', fontSize: '14px' }}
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
                              {$for(v, v.logs, 'l', (v) => (
                                <>
                                  <tr data-slot="table-row" className={$cx(undefined, P2)}>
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
                                      {$t(v.l?.when)}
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
                                      {$t(v.l?.who)}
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
                                      {$t(v.l?.act)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px',
                                        borderTop: '1px solid var(--border)',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {$t(v.l?.field)}
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{
                                        padding: '12px 24px 12px 12px',
                                        borderTop: '1px solid var(--border)',
                                        color: 'var(--muted-foreground)',
                                      }}
                                    >
                                      {$t(v.l?.change)}
                                    </td>
                                  </tr>
                                </>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {v.tb_clg?.pg?.show ? (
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
                                {$t(v.tb_clg?.pg?.range)}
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
                                      onClick={v.tb_clg?.pg?.prev}
                                      disabled={v.tb_clg?.pg?.prevDis}
                                      aria-label="Go to previous page"
                                      style={$css(
                                        `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_clg?.pg?.prevOp ?? ''}`,
                                      )}
                                      className={$cx(undefined, P0)}
                                    >
                                      <Ext $c={DS.Icon} name="chevron-left" />
                                      <span>{'Previous'}</span>
                                    </button>
                                  </li>
                                  {$for(v, v.tb_clg?.pg?.items, 'it', (v) => (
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
                                      onClick={v.tb_clg?.pg?.next}
                                      disabled={v.tb_clg?.pg?.nextDis}
                                      aria-label="Go to next page"
                                      style={$css(
                                        `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_clg?.pg?.nextOp ?? ''}`,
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
                      {v.tb_clg?.empty ? (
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
                {v.tLink ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '16px', lineHeight: '24px', fontWeight: '600' }}>
                          {'Linked Resources'}
                        </span>
                        <span
                          data-as-tip=""
                          style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}
                        >
                          {$t(v.linkNote)}
                        </span>
                      </div>{' '}
                      <div
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '20px 16px' }}
                      >
                        {' '}
                        {v.hasPj ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                minWidth: '0',
                                padding: '18px 20px',
                                borderRadius: '20px',
                                border: '1px solid var(--border)',
                                background: 'var(--glass-inner, var(--card))',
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
                                  <Ext $c={DS.Icon} name="folder" />
                                </span>
                                <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                  {'Projects'}
                                </span>
                              </div>
                              {$for(v, v.pjRows, 'j', (v) => (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.j?.name)}</span>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {$t(v.j?.scope)}
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>
                          </>
                        ) : null}{' '}
                        {v.hasPr ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                minWidth: '0',
                                padding: '18px 20px',
                                borderRadius: '20px',
                                border: '1px solid var(--border)',
                                background: 'var(--glass-inner, var(--card))',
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
                                  <Ext $c={DS.Icon} name="credit-card" />
                                </span>
                                <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                  {'Card products'}
                                </span>
                              </div>
                              {$for(v, v.prRows, 'j', (v) => (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.j?.name)}</span>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      <>
                                        {$t(v.j?.tiers)}
                                        {' · BIN '}
                                        {$t(v.j?.bin)}
                                      </>
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>
                          </>
                        ) : null}{' '}
                        {v.hasBa ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                minWidth: '0',
                                padding: '18px 20px',
                                borderRadius: '20px',
                                border: '1px solid var(--border)',
                                background: 'var(--glass-inner, var(--card))',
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
                                  <Ext $c={DS.Icon} name="wallet" />
                                </span>
                                <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                  {'Wallet & Budget'}
                                </span>
                              </div>
                              {$for(v, v.baRows, 'j', (v) => (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.j?.name)}</span>
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      <>
                                        {$t(v.j?.contract)}
                                        {' · '}
                                        {$t(v.j?.used)}
                                      </>
                                    </span>
                                  </div>
                                </>
                              ))}
                            </div>
                          </>
                        ) : null}{' '}
                        {v.hasEx ? (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '14px',
                                minWidth: '0',
                                padding: '18px 20px',
                                borderRadius: '20px',
                                border: '1px solid var(--border)',
                                background: 'var(--glass-inner, var(--card))',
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
                                  <Ext $c={DS.Icon} name="file-text" />
                                </span>
                                <span style={{ fontSize: '15px', lineHeight: '22px', fontWeight: '600' }}>
                                  {$t(v.exTitle)}
                                </span>
                              </div>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,150px),1fr))',
                                  gap: '14px 20px',
                                }}
                              >
                                {$for(v, v.exRows, 'x', (v) => (
                                  <>
                                    <div
                                      style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}
                                    >
                                      <span
                                        style={{
                                          fontSize: '12px',
                                          lineHeight: '16px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                      >
                                        {$t(v.x?.k)}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '14px',
                                          lineHeight: '20px',
                                          overflowWrap: 'anywhere',
                                          color: 'inherit',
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
                      </div>{' '}
                      {v.noLink ? (
                        <>
                          <div
                            style={{
                              padding: '28px 16px',
                              border: '1px dashed var(--border)',
                              borderRadius: '20px',
                              textAlign: 'center',
                              fontSize: '14px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {$t(v.linkEmpty)}
                          </div>
                        </>
                      ) : null}{' '}
                    </div>{' '}
                  </>
                ) : null}
              </>
            ) : null}
            {v.dt?.obOpen ? (
              <>
                <div
                  data-slot="sheet-overlay"
                  onClick={v.dt?.obCancel}
                  style={{ position: 'fixed', inset: '0', zIndex: '60', background: 'rgba(0,0,0,.5)' }}
                />
                <aside
                  data-side="right"
                  data-slot="sheet-content"
                  data-ub-drawer="md"
                  role="dialog"
                  aria-modal="true"
                  aria-label={v.dt?.obTitle}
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
                    {' '}
                    <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {' '}
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '0' }}>
                        <span
                          style={{ fontSize: '22px', lineHeight: '30px', fontWeight: '600', letterSpacing: '-0.02em' }}
                        >
                          {$t(v.dt?.obTitle)}
                        </span>
                        <span
                          data-ub-dw-tip=""
                          data-info-tip={v.dt?.obIntro}
                          tabindex="0"
                          role="img"
                          aria-label={v.dt?.obIntro}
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
                      </span>{' '}
                    </div>{' '}
                    <button
                      data-slot="button"
                      data-variant="ghost"
                      aria-label={v.dt?.obCancelLabel}
                      title={v.dt?.obCancelLabel}
                      onClick={v.dt?.obCancel}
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
                      overflowX: 'hidden',
                      padding: '24px 28px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '24px',
                    }}
                  >
                    {' '}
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
                        {$for(v, v.dt?.obSteps, 's', (v) => (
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
                    </div>{' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {' '}
                      <span style={{ fontSize: '18px', lineHeight: '24px', fontWeight: '600' }}>
                        {$t(v.dt?.obStepTitle)}
                      </span>{' '}
                      <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                        {$t(v.dt?.obStepDesc)}
                      </span>{' '}
                      {v.dt?.obS4 ? (
                        <>
                          <div style={{ marginLeft: 'auto', display: 'flex', paddingRight: '15px' }}>
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={v.dt?.obCapAll?.on}
                              onClick={v.dt?.obCapAll?.toggle}
                              style={{
                                flex: 'none',
                                whiteSpace: 'nowrap',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                minHeight: '36px',
                                padding: '0',
                                border: 'none',
                                background: 'transparent',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                fontSize: '13px',
                                fontWeight: '500',
                                color: 'var(--foreground)',
                              }}
                            >
                              <span style={{ marginRight: '4px' }}>{$t(v.dt?.obCapAll?.label)}</span>
                              <span
                                aria-hidden="true"
                                style={$css(
                                  `width:20px;height:20px;flex:none;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;border:1px solid ${v.dt?.obCapAll?.bd ?? ''};background:${v.dt?.obCapAll?.bg ?? ''};color:var(--primary-foreground)`,
                                )}
                              >
                                {v.dt?.obCapAll?.on ? (
                                  <>
                                    <Ext $c={DS.Icon} name="check" />
                                  </>
                                ) : null}
                              </span>
                              <span aria-hidden="true" style={{ visibility: 'hidden' }}>
                                {$t(v.dt?.obCapAll?.grant)}
                              </span>
                            </button>
                          </div>
                        </>
                      ) : null}{' '}
                    </div>
                    {v.dt?.obHasModes ? (
                      <>
                        <div role="radiogroup" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                          {$for(v, v.dt?.obModes, 'c', (v) => (
                            <>
                              <button
                                type="button"
                                role="radio"
                                aria-checked={v.c?.on}
                                onClick={v.c?.pick}
                                style={$css(
                                  `height:40px;padding:0 16px;border-radius:999px;border:1px solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''};color:${v.c?.fg ?? ''};font-family:inherit;font-size:14px;font-weight:${v.c?.fw ?? ''};cursor:pointer`,
                                )}
                              >
                                {$t(v.c?.label)}
                              </button>
                            </>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obS0 ? (
                      <>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '0' }}>
                          {' '}
                          <Ext $c={DS.Label}>{[<Fragment key={0}>{$t(v.dt?.obLogoLabel)}</Fragment>]}</Ext>{' '}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            {' '}
                            <div
                              style={$css(
                                `width:72px;height:72px;flex:none;box-sizing:border-box;border-radius:16px;border:1px dashed ${v.dt?.obLogoBd ?? ''};background:var(--muted) center/cover no-repeat;background-image:${v.dt?.obLogoBg ?? ''};display:flex;align-items:center;justify-content:center;overflow:hidden;color:var(--muted-foreground)`,
                              )}
                            >
                              {' '}
                              {v.dt?.obNoLogo ? (
                                <>
                                  <Ext $c={DS.Icon} name="image" />
                                </>
                              ) : null}{' '}
                            </div>{' '}
                            <div
                              style={{
                                flex: '1',
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                alignItems: 'flex-start',
                              }}
                            >
                              {' '}
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {' '}
                                <label
                                  data-slot="button"
                                  data-variant="secondary"
                                  data-size="sm"
                                  style={{
                                    cursor: 'pointer',
                                    borderRadius: '999px',
                                    gap: '6px',
                                    border: 'none',
                                    background: 'var(--secondary, var(--muted))',
                                  }}
                                >
                                  <Ext $c={DS.Icon} name="upload" />
                                  {$t(v.dt?.obLogoBtn)}
                                  <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/svg+xml,image/webp"
                                    onChange={v.dt?.obLogoPick}
                                    style={{ display: 'none' }}
                                  />
                                </label>{' '}
                                {v.dt?.obHasLogo ? (
                                  <>
                                    <button
                                      type="button"
                                      data-slot="button"
                                      data-variant="ghost"
                                      data-size="sm"
                                      onClick={v.dt?.obLogoClear}
                                      style={{ borderRadius: '999px' }}
                                    >
                                      {$t(v.dt?.obLogoRemove)}
                                    </button>
                                  </>
                                ) : null}{' '}
                              </div>{' '}
                              <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                {$t(v.dt?.obLogoHint)}
                              </span>{' '}
                            </div>{' '}
                          </div>{' '}
                          {v.dt?.obHasLogoErr ? (
                            <>
                              <span style={{ fontSize: '12px', color: 'var(--destructive)', paddingLeft: '4px' }}>
                                {$t(v.dt?.obLogoErr)}
                              </span>
                            </>
                          ) : null}
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obHasH1 ? (
                      <>
                        <span
                          style={{
                            fontSize: '12px',
                            lineHeight: '16px',
                            fontWeight: '500',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {$t(v.dt?.obH1)}
                        </span>
                      </>
                    ) : null}
                    {v.dt?.obForm ? (
                      <>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
                            gap: '16px',
                          }}
                        >
                          {$for(v, v.dt?.obFields, 'o', (v) => (
                            <>
                              <div
                                style={$css(
                                  `display:flex;flex-direction:column;gap:6px;min-width:0;grid-column:${v.o?.col ?? ''}`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'baseline',
                                    justifyContent: 'space-between',
                                    gap: '2px 8px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <span style={{ whiteSpace: 'nowrap' }}>
                                    {$t(v.o?.label)}
                                    {v.o?.req ? (
                                      <>
                                        <span
                                          aria-hidden="true"
                                          style={{ color: 'var(--destructive)', marginLeft: '2px' }}
                                        >
                                          {'*'}
                                        </span>
                                      </>
                                    ) : null}
                                  </span>
                                  <span
                                    style={{ fontSize: '12px', fontWeight: '400', color: 'var(--muted-foreground)' }}
                                  >
                                    {$t(v.o?.aside)}
                                  </span>
                                </span>{' '}
                                {v.o?.isText ? (
                                  <>
                                    <input
                                      data-slot="input"
                                      disabled={v.o?.locked}
                                      required={v.o?.req}
                                      aria-required={v.o?.req}
                                      type={v.o?.type}
                                      value={$val(v.o?.value)}
                                      onChange={v.o?.set}
                                      placeholder={v.o?.ph}
                                      aria-invalid={v.o?.invalid}
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </>
                                ) : null}{' '}
                                {v.o?.isSel ? (
                                  <>
                                    <span style={{ position: 'relative', display: 'flex' }}>
                                      <select
                                        data-slot="input"
                                        value={$val(v.o?.value)}
                                        onChange={v.o?.set}
                                        disabled={v.o?.locked}
                                        style={$css(
                                          `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;padding-right:40px;appearance:none;-webkit-appearance:none;background:${v.o?.bg ?? ''};color:var(--foreground);opacity:1;cursor:${v.o?.cursor ?? ''}`,
                                        )}
                                      >
                                        {$for(v, v.o?.options, 'op', (v) => (
                                          <>
                                            <option value={$val(v.op?.v)}>{$t(v.op?.t)}</option>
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
                                {v.o?.isMulti ? (
                                  <>
                                    <div style={{ position: 'relative' }}>
                                      <button
                                        type="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={v.o?.msOpen}
                                        onClick={v.o?.msToggle}
                                        style={$css(
                                          `display:flex;align-items:center;gap:8px;min-height:36px;width:100%;padding:5px 12px 5px 6px;box-sizing:border-box;border-radius:999px;border:1px solid ${v.o?.msBd ?? ''};background:var(--card);box-shadow:var(--shadow-xs);cursor:pointer;font-family:inherit;text-align:left;color:var(--foreground)`,
                                        )}
                                      >
                                        <span
                                          style={$css(
                                            `flex:1;min-width:0;display:flex;flex-wrap:nowrap;overflow:hidden;gap:4px;padding-left:${v.o?.msPadL ?? ''}`,
                                          )}
                                        >
                                          {$for(v, v.o?.msChips, 'c', (v) => (
                                            <>
                                              <span
                                                style={{
                                                  flex: '0 1 auto',
                                                  minWidth: '0',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '2px',
                                                  height: '24px',
                                                  padding: '0 3px 0 10px',
                                                  borderRadius: '999px',
                                                  background: 'var(--secondary)',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    minWidth: '0',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {$t(v.c?.label)}
                                                </span>
                                                <span
                                                  aria-hidden="true"
                                                  title={v.c?.removeLabel}
                                                  onClick={v.c?.remove}
                                                  style={{
                                                    flex: 'none',
                                                    width: '24px',
                                                    height: '24px',
                                                    margin: '-3px -6px -3px -2px',
                                                    cursor: 'pointer',
                                                    borderRadius: '999px',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--muted-foreground)',
                                                    fontSize: '13px',
                                                    lineHeight: '1',
                                                  }}
                                                >
                                                  {'×'}
                                                </span>
                                              </span>
                                            </>
                                          ))}
                                          {v.o?.msHasMore ? (
                                            <>
                                              <span
                                                title={v.o?.msMoreTitle}
                                                style={{
                                                  flex: 'none',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  height: '24px',
                                                  padding: '0 10px',
                                                  borderRadius: '999px',
                                                  border: '1px solid var(--border)',
                                                  boxSizing: 'border-box',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                  color: 'var(--muted-foreground)',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {$t(v.o?.msMore)}
                                              </span>
                                            </>
                                          ) : null}
                                          {v.o?.msEmpty ? (
                                            <>
                                              <span
                                                style={{
                                                  fontSize: '14px',
                                                  lineHeight: '24px',
                                                  color: 'var(--muted-foreground)',
                                                }}
                                              >
                                                {$t(v.o?.msPh)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                        <Ext $c={DS.Icon} name="chevron-down" />
                                      </button>
                                      {v.o?.msOpen ? (
                                        <>
                                          <div
                                            onClick={v.o?.msClose}
                                            style={{ position: 'fixed', inset: '0', zIndex: '40' }}
                                          />
                                          <div
                                            role="listbox"
                                            aria-multiselectable="true"
                                            style={{
                                              position: 'absolute',
                                              top: 'calc(100% + 6px)',
                                              left: '0',
                                              right: '0',
                                              zIndex: '41',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                              padding: '6px',
                                              borderRadius: '18px',
                                              border: '1px solid var(--border)',
                                              background: 'var(--popover)',
                                              color: 'var(--popover-foreground)',
                                              boxShadow: 'var(--shadow-md)',
                                            }}
                                          >
                                            <div style={{ position: 'relative', padding: '0 0 4px' }}>
                                              <span
                                                style={{
                                                  position: 'absolute',
                                                  left: '12px',
                                                  top: '10px',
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
                                                value={$val(v.o?.msQ)}
                                                onChange={v.o?.msOnQ}
                                                placeholder={v.o?.msSearchPh}
                                                aria-label={v.o?.msSearchPh}
                                                autoFocus={true}
                                                style={{
                                                  height: '36px',
                                                  borderRadius: '999px',
                                                  padding: '0 14px 0 34px',
                                                }}
                                              />
                                            </div>
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '2px',
                                                maxHeight: '264px',
                                                overflowY: 'auto',
                                              }}
                                            >
                                              {v.o?.msShowAll ? (
                                                <>
                                                  <div
                                                    role="option"
                                                    aria-selected={v.o?.msAllOn}
                                                    tabindex="0"
                                                    onClick={v.o?.msToggleAll}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      minHeight: '36px',
                                                      padding: '0 12px',
                                                      borderRadius: '12px',
                                                      cursor: 'pointer',
                                                      fontSize: '14px',
                                                      fontWeight: '600',
                                                      borderBottom: '1px solid var(--border)',
                                                      marginBottom: '2px',
                                                    }}
                                                    className={$cx(undefined, P3)}
                                                  >
                                                    <Ext
                                                      $c={DS.Checkbox}
                                                      $hs={$hostStyle('pointer-events:none')}
                                                      checked={v.o?.msAllOn}
                                                      tabindex="-1"
                                                    />
                                                    <span style={{ flex: '1', minWidth: '0' }}>
                                                      {$t(v.o?.msAllLabel)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontWeight: '400',
                                                        fontSize: '12px',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      {$t(v.o?.msAllCount)}
                                                    </span>
                                                  </div>
                                                </>
                                              ) : null}
                                              {$for(v, v.o?.msItems, 'it', (v) => (
                                                <>
                                                  <div
                                                    role="option"
                                                    aria-selected={v.it?.on}
                                                    tabindex="0"
                                                    onClick={v.it?.toggle}
                                                    style={$css(
                                                      `display:flex;align-items:center;gap:10px;min-height:36px;padding:0 12px;border-radius:12px;cursor:pointer;font-size:14px;background:${v.it?.bg ?? ''}`,
                                                    )}
                                                    className={$cx(undefined, P3)}
                                                  >
                                                    <Ext
                                                      $c={DS.Checkbox}
                                                      $hs={$hostStyle('pointer-events:none')}
                                                      checked={v.it?.on}
                                                      tabindex="-1"
                                                    />
                                                    <span style={{ flex: '1', minWidth: '0' }}>{$t(v.it?.label)}</span>
                                                  </div>
                                                </>
                                              ))}
                                              {v.o?.msNoRes ? (
                                                <>
                                                  <span
                                                    style={{
                                                      padding: '10px 12px',
                                                      fontSize: '13px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.o?.msNoResText)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </div>
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}{' '}
                                {v.o?.hasErr ? (
                                  <>
                                    <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>
                                      {$t(v.o?.err)}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obInvite ? (
                      <>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {$for(v, v.dt?.obAdms, 'ad', (v) => (
                            <>
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '14px',
                                  padding: '16px',
                                  borderRadius: '20px',
                                  border: '1px solid var(--border)',
                                  background: 'var(--card)',
                                }}
                              >
                                {' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '12px',
                                    minHeight: '32px',
                                  }}
                                >
                                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.ad?.title)}</span>
                                  {v.ad?.canRemove ? (
                                    <>
                                      <button
                                        type="button"
                                        data-slot="button"
                                        data-variant="ghost"
                                        data-size="icon"
                                        onClick={v.ad?.remove}
                                        aria-label={v.ad?.removeLabel}
                                        title={v.ad?.removeLabel}
                                        style={{
                                          width: '32px',
                                          height: '32px',
                                          borderRadius: '999px',
                                          color: 'var(--muted-foreground)',
                                        }}
                                        className={$cx(undefined, P4)}
                                      >
                                        <Ext $c={DS.Icon} name="trash-2" />
                                      </button>
                                    </>
                                  ) : null}
                                </div>{' '}
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
                                    gap: '16px',
                                  }}
                                >
                                  {$for(v, v.ad?.fields, 'fd', (v) => (
                                    <>
                                      <div
                                        style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' }}
                                      >
                                        <span style={{ fontSize: '13px', fontWeight: '500' }}>
                                          {$t(v.fd?.label)}
                                          <span
                                            aria-hidden="true"
                                            style={{ color: 'var(--destructive)', marginLeft: '2px' }}
                                          >
                                            {'*'}
                                          </span>
                                        </span>
                                        <input
                                          data-slot="input"
                                          type={v.fd?.type}
                                          value={$val(v.fd?.value)}
                                          onChange={v.fd?.set}
                                          placeholder={v.fd?.ph}
                                          aria-invalid={v.fd?.invalid}
                                          aria-required="true"
                                          style={{
                                            height: '40px',
                                            borderRadius: '999px',
                                            padding: '0 16px',
                                            boxSizing: 'border-box',
                                          }}
                                        />
                                        {v.fd?.hasErr ? (
                                          <>
                                            <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>
                                              {$t(v.fd?.err)}
                                            </span>
                                          </>
                                        ) : null}
                                      </div>
                                    </>
                                  ))}
                                </div>
                              </div>
                            </>
                          ))}
                          <div style={{ display: 'flex' }}>
                            <button
                              type="button"
                              data-slot="button"
                              data-variant="outline"
                              data-size="sm"
                              onClick={v.dt?.obAddAdm}
                              style={{ borderRadius: '999px', gap: '6px' }}
                            >
                              <Ext $c={DS.Icon} name="plus" />
                              {$t(v.dt?.obAddAdmLabel)}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obHasNote ? (
                      <>
                        <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                          {$t(v.dt?.obNote)}
                        </span>
                      </>
                    ) : null}
                    {v.dt?.obHasH2 ? (
                      <>
                        <span
                          style={{
                            fontSize: '12px',
                            lineHeight: '16px',
                            fontWeight: '500',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            color: 'var(--muted-foreground)',
                            paddingTop: '8px',
                          }}
                        >
                          {$t(v.dt?.obH2)}
                        </span>
                      </>
                    ) : null}
                    {v.dt?.obForm2 ? (
                      <>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,400px),1fr))',
                            gap: '16px',
                          }}
                        >
                          {$for(v, v.dt?.obFields2, 'o', (v) => (
                            <>
                              <div
                                style={$css(
                                  `display:flex;flex-direction:column;gap:6px;min-width:0;grid-column:${v.o?.col ?? ''}`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'baseline',
                                    justifyContent: 'space-between',
                                    gap: '2px 8px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <span style={{ whiteSpace: 'nowrap' }}>
                                    {$t(v.o?.label)}
                                    {v.o?.req ? (
                                      <>
                                        <span
                                          aria-hidden="true"
                                          style={{ color: 'var(--destructive)', marginLeft: '2px' }}
                                        >
                                          {'*'}
                                        </span>
                                      </>
                                    ) : null}
                                  </span>
                                  <span
                                    style={{ fontSize: '12px', fontWeight: '400', color: 'var(--muted-foreground)' }}
                                  >
                                    {$t(v.o?.aside)}
                                  </span>
                                </span>{' '}
                                {v.o?.isText ? (
                                  <>
                                    <input
                                      data-slot="input"
                                      disabled={v.o?.locked}
                                      required={v.o?.req}
                                      aria-required={v.o?.req}
                                      type={v.o?.type}
                                      value={$val(v.o?.value)}
                                      onChange={v.o?.set}
                                      placeholder={v.o?.ph}
                                      aria-invalid={v.o?.invalid}
                                      style={{
                                        height: '40px',
                                        borderRadius: '999px',
                                        padding: '0 16px',
                                        boxSizing: 'border-box',
                                      }}
                                    />
                                  </>
                                ) : null}{' '}
                                {v.o?.isSel ? (
                                  <>
                                    <span style={{ position: 'relative', display: 'flex' }}>
                                      <select
                                        data-slot="input"
                                        value={$val(v.o?.value)}
                                        onChange={v.o?.set}
                                        disabled={v.o?.locked}
                                        style={$css(
                                          `width:100%;height:40px;border-radius:999px;padding:0 16px;box-sizing:border-box;padding-right:40px;appearance:none;-webkit-appearance:none;background:${v.o?.bg ?? ''};color:var(--foreground);opacity:1;cursor:${v.o?.cursor ?? ''}`,
                                        )}
                                      >
                                        {$for(v, v.o?.options, 'op', (v) => (
                                          <>
                                            <option value={$val(v.op?.v)}>{$t(v.op?.t)}</option>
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
                                {v.o?.isMulti ? (
                                  <>
                                    <div style={{ position: 'relative' }}>
                                      <button
                                        type="button"
                                        aria-haspopup="listbox"
                                        aria-expanded={v.o?.msOpen}
                                        onClick={v.o?.msToggle}
                                        style={$css(
                                          `display:flex;align-items:center;gap:8px;min-height:36px;width:100%;padding:5px 12px 5px 6px;box-sizing:border-box;border-radius:999px;border:1px solid ${v.o?.msBd ?? ''};background:var(--card);box-shadow:var(--shadow-xs);cursor:pointer;font-family:inherit;text-align:left;color:var(--foreground)`,
                                        )}
                                      >
                                        <span
                                          style={$css(
                                            `flex:1;min-width:0;display:flex;flex-wrap:nowrap;overflow:hidden;gap:4px;padding-left:${v.o?.msPadL ?? ''}`,
                                          )}
                                        >
                                          {$for(v, v.o?.msChips, 'c', (v) => (
                                            <>
                                              <span
                                                style={{
                                                  flex: '0 1 auto',
                                                  minWidth: '0',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  gap: '2px',
                                                  height: '24px',
                                                  padding: '0 3px 0 10px',
                                                  borderRadius: '999px',
                                                  background: 'var(--secondary)',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                <span
                                                  style={{
                                                    minWidth: '0',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {$t(v.c?.label)}
                                                </span>
                                                <span
                                                  aria-hidden="true"
                                                  title={v.c?.removeLabel}
                                                  onClick={v.c?.remove}
                                                  style={{
                                                    flex: 'none',
                                                    width: '24px',
                                                    height: '24px',
                                                    margin: '-3px -6px -3px -2px',
                                                    cursor: 'pointer',
                                                    borderRadius: '999px',
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--muted-foreground)',
                                                    fontSize: '13px',
                                                    lineHeight: '1',
                                                  }}
                                                >
                                                  {'×'}
                                                </span>
                                              </span>
                                            </>
                                          ))}
                                          {v.o?.msHasMore ? (
                                            <>
                                              <span
                                                title={v.o?.msMoreTitle}
                                                style={{
                                                  flex: 'none',
                                                  display: 'inline-flex',
                                                  alignItems: 'center',
                                                  height: '24px',
                                                  padding: '0 10px',
                                                  borderRadius: '999px',
                                                  border: '1px solid var(--border)',
                                                  boxSizing: 'border-box',
                                                  fontSize: '12px',
                                                  fontWeight: '500',
                                                  color: 'var(--muted-foreground)',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {$t(v.o?.msMore)}
                                              </span>
                                            </>
                                          ) : null}
                                          {v.o?.msEmpty ? (
                                            <>
                                              <span
                                                style={{
                                                  fontSize: '14px',
                                                  lineHeight: '24px',
                                                  color: 'var(--muted-foreground)',
                                                }}
                                              >
                                                {$t(v.o?.msPh)}
                                              </span>
                                            </>
                                          ) : null}
                                        </span>
                                        <Ext $c={DS.Icon} name="chevron-down" />
                                      </button>
                                      {v.o?.msOpen ? (
                                        <>
                                          <div
                                            onClick={v.o?.msClose}
                                            style={{ position: 'fixed', inset: '0', zIndex: '40' }}
                                          />
                                          <div
                                            role="listbox"
                                            aria-multiselectable="true"
                                            style={{
                                              position: 'absolute',
                                              top: 'calc(100% + 6px)',
                                              left: '0',
                                              right: '0',
                                              zIndex: '41',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '2px',
                                              padding: '6px',
                                              borderRadius: '18px',
                                              border: '1px solid var(--border)',
                                              background: 'var(--popover)',
                                              color: 'var(--popover-foreground)',
                                              boxShadow: 'var(--shadow-md)',
                                            }}
                                          >
                                            <div style={{ position: 'relative', padding: '0 0 4px' }}>
                                              <span
                                                style={{
                                                  position: 'absolute',
                                                  left: '12px',
                                                  top: '10px',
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
                                                value={$val(v.o?.msQ)}
                                                onChange={v.o?.msOnQ}
                                                placeholder={v.o?.msSearchPh}
                                                aria-label={v.o?.msSearchPh}
                                                autoFocus={true}
                                                style={{
                                                  height: '36px',
                                                  borderRadius: '999px',
                                                  padding: '0 14px 0 34px',
                                                }}
                                              />
                                            </div>
                                            <div
                                              style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '2px',
                                                maxHeight: '264px',
                                                overflowY: 'auto',
                                              }}
                                            >
                                              {v.o?.msShowAll ? (
                                                <>
                                                  <div
                                                    role="option"
                                                    aria-selected={v.o?.msAllOn}
                                                    tabindex="0"
                                                    onClick={v.o?.msToggleAll}
                                                    style={{
                                                      display: 'flex',
                                                      alignItems: 'center',
                                                      gap: '10px',
                                                      minHeight: '36px',
                                                      padding: '0 12px',
                                                      borderRadius: '12px',
                                                      cursor: 'pointer',
                                                      fontSize: '14px',
                                                      fontWeight: '600',
                                                      borderBottom: '1px solid var(--border)',
                                                      marginBottom: '2px',
                                                    }}
                                                    className={$cx(undefined, P3)}
                                                  >
                                                    <Ext
                                                      $c={DS.Checkbox}
                                                      $hs={$hostStyle('pointer-events:none')}
                                                      checked={v.o?.msAllOn}
                                                      tabindex="-1"
                                                    />
                                                    <span style={{ flex: '1', minWidth: '0' }}>
                                                      {$t(v.o?.msAllLabel)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontWeight: '400',
                                                        fontSize: '12px',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      {$t(v.o?.msAllCount)}
                                                    </span>
                                                  </div>
                                                </>
                                              ) : null}
                                              {$for(v, v.o?.msItems, 'it', (v) => (
                                                <>
                                                  <div
                                                    role="option"
                                                    aria-selected={v.it?.on}
                                                    tabindex="0"
                                                    onClick={v.it?.toggle}
                                                    style={$css(
                                                      `display:flex;align-items:center;gap:10px;min-height:36px;padding:0 12px;border-radius:12px;cursor:pointer;font-size:14px;background:${v.it?.bg ?? ''}`,
                                                    )}
                                                    className={$cx(undefined, P3)}
                                                  >
                                                    <Ext
                                                      $c={DS.Checkbox}
                                                      $hs={$hostStyle('pointer-events:none')}
                                                      checked={v.it?.on}
                                                      tabindex="-1"
                                                    />
                                                    <span style={{ flex: '1', minWidth: '0' }}>{$t(v.it?.label)}</span>
                                                  </div>
                                                </>
                                              ))}
                                              {v.o?.msNoRes ? (
                                                <>
                                                  <span
                                                    style={{
                                                      padding: '10px 12px',
                                                      fontSize: '13px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.o?.msNoResText)}
                                                  </span>
                                                </>
                                              ) : null}
                                            </div>
                                          </div>
                                        </>
                                      ) : null}
                                    </div>
                                  </>
                                ) : null}{' '}
                                {v.o?.hasErr ? (
                                  <>
                                    <span style={{ fontSize: '12px', color: 'var(--destructive)' }}>
                                      {$t(v.o?.err)}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obHasWal ? (
                      <>
                        <div
                          style={{
                            flex: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            background: 'var(--card)',
                          }}
                        >
                          {' '}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)',
                              gap: '12px',
                              alignItems: 'center',
                              padding: '10px 16px',
                              background: 'var(--muted)',
                              fontSize: '12px',
                              fontWeight: '600',
                              letterSpacing: '.04em',
                              textTransform: 'uppercase',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {$for(v, v.dt?.obWalCols, 'h', (v) => (
                              <>
                                <span>{$t(v.h)}</span>
                              </>
                            ))}
                          </div>{' '}
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)',
                              gap: '12px',
                              alignItems: 'center',
                              minHeight: '56px',
                              padding: '8px 16px',
                              borderTop: '1px solid var(--border)',
                              fontSize: '14px',
                            }}
                          >
                            <span style={{ minWidth: '0' }}>{$t(v.dt?.obWalName?.label)}</span>
                            <input
                              data-slot="input"
                              value={$val(v.dt?.obWalName?.value)}
                              onChange={v.dt?.obWalName?.set}
                              placeholder={v.dt?.obWalName?.ph}
                              aria-label={v.dt?.obWalName?.label}
                              style={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 16px',
                                boxSizing: 'border-box',
                                background: 'var(--card)',
                              }}
                            />
                          </div>{' '}
                          {$for(v, v.dt?.obWal, 'w', (v) => (
                            <>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)',
                                  gap: '12px',
                                  alignItems: 'center',
                                  minHeight: '48px',
                                  padding: '10px 16px',
                                  borderTop: '1px solid var(--border)',
                                  fontSize: '14px',
                                  lineHeight: '20px',
                                }}
                              >
                                <span style={{ minWidth: '0', color: 'var(--muted-foreground)' }}>{$t(v.w?.k)}</span>
                                {v.w?.isText ? (
                                  <>
                                    <span style={{ minWidth: '0', fontWeight: '500' }}>{$t(v.w?.v)}</span>
                                  </>
                                ) : null}
                                {v.w?.isBadge ? (
                                  <>
                                    <span
                                      style={{
                                        justifySelf: 'start',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        height: '24px',
                                        padding: '0 10px',
                                        borderRadius: '999px',
                                        fontSize: '12px',
                                        fontWeight: '500',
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
                                      {$t(v.w?.v)}
                                    </span>
                                  </>
                                ) : null}
                                {v.w?.isSel ? (
                                  <>
                                    <span style={{ position: 'relative', display: 'flex', minWidth: '0' }}>
                                      <select
                                        data-slot="input"
                                        value={$val(v.w?.v)}
                                        onChange={v.w?.set}
                                        aria-label={v.w?.k}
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
                                          cursor: 'pointer',
                                        }}
                                      >
                                        {$for(v, v.w?.options, 'op', (v) => (
                                          <>
                                            <option value={$val(v.op?.v)}>{$t(v.op?.t)}</option>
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
                                {v.w?.isSw ? (
                                  <>
                                    <span
                                      style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '40px' }}
                                    >
                                      <Ext
                                        $c={DS.Switch}
                                        checked={v.w?.on}
                                        onCheckedChange={v.w?.toggle}
                                        aria-label={v.w?.k}
                                      />
                                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.w?.stateText)}</span>
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </>
                          ))}
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obHasNote2 ? (
                      <>
                        <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                          {$t(v.dt?.obNote2)}
                        </span>
                      </>
                    ) : null}
                    {v.dt?.obOpm ? (
                      <>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          <div
                            role="radiogroup"
                            aria-label="Operating model"
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                              gap: '12px',
                            }}
                          >
                            {$for(v, v.dt?.opmCards, 'c', (v) => (
                              <>
                                <button
                                  type="button"
                                  role="radio"
                                  aria-checked={v.c?.on}
                                  disabled={v.c?.dis}
                                  aria-disabled={v.c?.dis}
                                  onClick={v.c?.pick}
                                  style={$css(
                                    `display:flex;flex-direction:column;align-items:stretch;gap:6px;min-width:0;padding:${v.c?.pad ?? ''};border-radius:20px;border:${v.c?.bw ?? ''} solid ${v.c?.bd ?? ''};background:${v.c?.bg ?? ''};color:var(--foreground);font-family:inherit;text-align:left;cursor:${v.c?.cursor ?? ''};opacity:${v.c?.op ?? ''}`,
                                  )}
                                >
                                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span
                                      style={{
                                        flex: '1',
                                        minWidth: '0',
                                        fontSize: '15px',
                                        lineHeight: '22px',
                                        fontWeight: '600',
                                      }}
                                    >
                                      {$t(v.c?.title)}
                                    </span>
                                    <span
                                      aria-hidden="true"
                                      style={$css(
                                        `flex:none;width:18px;height:18px;box-sizing:border-box;border-radius:999px;border:2px solid ${v.c?.dotBd ?? ''};display:flex;align-items:center;justify-content:center`,
                                      )}
                                    >
                                      <span
                                        style={$css(
                                          `width:8px;height:8px;border-radius:999px;background:${v.c?.dot ?? ''}`,
                                        )}
                                      />
                                    </span>
                                  </span>
                                  <span
                                    style={{ fontSize: '13px', lineHeight: '19px', color: 'var(--muted-foreground)' }}
                                  >
                                    {$t(v.c?.desc)}
                                  </span>
                                  {v.c?.dis ? (
                                    <>
                                      <span
                                        style={{
                                          alignSelf: 'flex-start',
                                          height: '22px',
                                          padding: '0 8px',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          borderRadius: '999px',
                                          fontSize: '12px',
                                          fontWeight: '500',
                                          background: 'var(--muted)',
                                          color: 'var(--muted-foreground)',
                                          border: '1px solid var(--border)',
                                        }}
                                      >
                                        {$t(v.c?.soon)}
                                      </span>
                                    </>
                                  ) : null}
                                </button>
                              </>
                            ))}
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'flex-start',
                              padding: '12px 16px',
                              borderRadius: '16px',
                              background: 'var(--muted)',
                              fontSize: '13px',
                              lineHeight: '20px',
                            }}
                          >
                            <span style={{ flex: 'none', display: 'flex', color: 'var(--primary)', paddingTop: '2px' }}>
                              <Ext $c={DS.Icon} name="info" />
                            </span>
                            <span style={{ flex: '1', minWidth: '0' }}>{$t(v.dt?.opmInfo)}</span>
                          </div>
                          <div
                            style={{
                              flex: 'none',
                              display: 'flex',
                              flexDirection: 'column',
                              border: '1px solid var(--border)',
                              borderRadius: '16px',
                              overflow: 'hidden',
                              background: 'var(--card)',
                            }}
                          >
                            {' '}
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(0,1fr) minmax(0,190px)',
                                gap: '12px',
                                alignItems: 'center',
                                padding: '10px 16px',
                                background: 'var(--muted)',
                                fontSize: '12px',
                                fontWeight: '600',
                                letterSpacing: '.04em',
                                textTransform: 'uppercase',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {$for(v, v.dt?.opmCols, 'h', (v) => (
                                <>
                                  <span>{$t(v.h)}</span>
                                </>
                              ))}
                            </div>{' '}
                            {$for(v, v.dt?.opmRows, 'r', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'minmax(0,1fr) minmax(0,190px)',
                                    gap: '12px',
                                    alignItems: 'center',
                                    minHeight: '48px',
                                    padding: '2px 16px',
                                    borderTop: '1px solid var(--border)',
                                    fontSize: '14px',
                                  }}
                                >
                                  <span style={{ minWidth: '0' }}>{$t(v.r?.label)}</span>
                                  <span
                                    style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}
                                  >
                                    <Ext
                                      $c={DS.Switch}
                                      checked={v.r?.on}
                                      onCheckedChange={v.r?.toggle}
                                      aria-label={v.r?.label}
                                    />
                                    <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                      {$t(v.r?.stateText)}
                                    </span>
                                  </span>
                                </div>
                              </>
                            ))}{' '}
                          </div>
                          <span style={{ fontSize: '13px', lineHeight: '20px', color: 'var(--muted-foreground)' }}>
                            {$t(v.dt?.opmNote)}
                          </span>
                        </div>
                      </>
                    ) : null}
                    {v.dt?.obS4 ? (
                      <>
                        {$for(v, v.dt?.obCapGroups, 'g', (v) => (
                          <>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <span style={{ fontSize: '13px', fontWeight: '600' }}>{$t(v.g?.title)}</span>
                              {$for(v, v.g?.rows, 'c', (v) => (
                                <>
                                  <button
                                    type="button"
                                    role="checkbox"
                                    aria-checked={v.c?.on}
                                    aria-disabled={v.c?.dis}
                                    onClick={v.c?.toggle}
                                    style={$css(
                                      `display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;min-height:48px;padding:10px 14px;border-radius:14px;border:1px solid var(--border);background:var(--card);color:var(--foreground);font-family:inherit;font-size:13px;text-align:left;cursor:pointer;opacity:${v.c?.op ?? ''}`,
                                    )}
                                  >
                                    <span
                                      style={{
                                        flex: '1 1 180px',
                                        minWidth: '0',
                                        fontWeight: '500',
                                        overflowWrap: 'anywhere',
                                      }}
                                    >
                                      {$t(v.c?.key)}
                                    </span>
                                    <span
                                      style={$css(
                                        `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.c?.st?.bg ?? ''};color:${v.c?.st?.fg ?? ''};border:1px solid ${v.c?.st?.bd ?? ''};white-space:nowrap`,
                                      )}
                                    >
                                      <span
                                        style={$css(
                                          `width:6px;height:6px;border-radius:999px;background:${v.c?.st?.dot ?? ''}`,
                                        )}
                                      />
                                      {$t(v.c?.st?.text)}
                                    </span>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                      <span
                                        aria-hidden="true"
                                        style={$css(
                                          `width:20px;height:20px;flex:none;border-radius:6px;border:1px solid ${v.c?.boxBd ?? ''};background:${v.c?.boxBg ?? ''};color:var(--primary-foreground);display:flex;align-items:center;justify-content:center`,
                                        )}
                                      >
                                        {v.c?.on ? (
                                          <>
                                            <Ext $c={DS.Icon} name="check" />
                                          </>
                                        ) : null}
                                      </span>
                                      <span>{$t(v.c?.grant)}</span>
                                    </span>
                                  </button>
                                </>
                              ))}
                              {v.g?.empty ? (
                                <>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.g?.emptyText)}
                                  </span>
                                </>
                              ) : null}
                            </div>
                          </>
                        ))}
                      </>
                    ) : null}
                    {v.dt?.obS5 ? (
                      <>
                        <div
                          style={{
                            flex: 'none',
                            alignSelf: 'flex-start',
                            maxWidth: '100%',
                            display: 'flex',
                            gap: '4px',
                            padding: '4px',
                            borderRadius: '999px',
                            border: '1px solid var(--border)',
                            overflowX: 'auto',
                          }}
                        >
                          {$for(v, v.dt?.obRtTabs, 't', (v) => (
                            <>
                              <button
                                type="button"
                                data-slot="button"
                                data-variant={v.t?.variant}
                                data-size="sm"
                                onClick={v.t?.go}
                                style={{
                                  flex: 'none',
                                  borderRadius: '999px',
                                  boxShadow: 'none',
                                  border: 'none',
                                  padding: '0 14px',
                                }}
                              >
                                {$t(v.t?.label)}
                              </button>
                            </>
                          ))}
                        </div>
                        <div
                          data-slot="table-container"
                          style={{
                            flex: 'none',
                            width: '100%',
                            overflowX: 'auto',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                            background: 'var(--background)',
                          }}
                        >
                          <table data-slot="table" style={{ width: '100%' }}>
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                {$for(v, v.dt?.obResCols, 'c', (v) => (
                                  <>
                                    <th data-slot="table-head" style={{ padding: '0 14px', whiteSpace: 'nowrap' }}>
                                      {$t(v.c)}
                                    </th>
                                  </>
                                ))}
                              </tr>
                            </thead>
                            <tbody data-slot="table-body">
                              {$for(v, v.dt?.obRes, 'r', (v) => (
                                <>
                                  <tr
                                    data-slot="table-row"
                                    onClick={v.r?.toggle}
                                    style={$css(`cursor:pointer;opacity:${v.r?.op ?? ''}`)}
                                  >
                                    <td data-slot="table-cell" style={{ padding: '10px 14px', width: '40px' }}>
                                      <span
                                        aria-hidden="true"
                                        style={$css(
                                          `width:20px;height:20px;flex:none;border-radius:6px;border:1px solid ${v.r?.boxBd ?? ''};background:${v.r?.boxBg ?? ''};color:var(--primary-foreground);display:flex;align-items:center;justify-content:center`,
                                        )}
                                      >
                                        {v.r?.on ? (
                                          <>
                                            <Ext $c={DS.Icon} name="check" />
                                          </>
                                        ) : null}
                                      </span>
                                    </td>
                                    <td data-slot="table-cell" style={{ padding: '10px 14px', whiteSpace: 'normal' }}>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.r?.name)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.r?.id)}
                                        </span>
                                      </div>
                                    </td>
                                    <td
                                      data-slot="table-cell"
                                      style={{ padding: '10px 14px', color: 'var(--muted-foreground)' }}
                                    >
                                      {$t(v.r?.owner)}
                                    </td>
                                    <td data-slot="table-cell" style={{ padding: '10px 14px', whiteSpace: 'normal' }}>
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
                                            `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;background:${v.r?.st?.bg ?? ''};color:${v.r?.st?.fg ?? ''};border:1px solid ${v.r?.st?.bd ?? ''};white-space:nowrap`,
                                          )}
                                        >
                                          <span
                                            style={$css(
                                              `width:6px;height:6px;border-radius:999px;background:${v.r?.st?.dot ?? ''}`,
                                            )}
                                          />
                                          {$t(v.r?.st?.text)}
                                        </span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.r?.why)}
                                        </span>
                                      </div>
                                    </td>
                                  </tr>
                                </>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.dt?.obResSum)}</span>
                      </>
                    ) : null}
                    {v.dt?.obS7 ? (
                      <>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                            gap: '14px',
                          }}
                        >
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
                            {$for(v, v.dt?.obRevL, 'sx', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                  }}
                                >
                                  <span
                                    style={{
                                      padding: '10px 14px',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      color: 'var(--muted-foreground)',
                                      background: 'var(--muted)',
                                    }}
                                  >
                                    {$t(v.sx?.title)}
                                  </span>
                                  {$for(v, v.sx?.rows, 'r', (v) => (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          alignItems: 'baseline',
                                          justifyContent: 'space-between',
                                          gap: '12px',
                                          padding: '10px 14px',
                                          borderTop: '1px solid var(--border)',
                                        }}
                                      >
                                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.r?.k)}
                                        </span>
                                        <span
                                          style={{
                                            flex: '1 1 auto',
                                            minWidth: '0',
                                            textAlign: 'right',
                                            fontSize: '13px',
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
                              </>
                            ))}
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: '0' }}>
                            {$for(v, v.dt?.obRevR, 'sx', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                  }}
                                >
                                  <span
                                    style={{
                                      padding: '10px 14px',
                                      fontSize: '12px',
                                      fontWeight: '600',
                                      color: 'var(--muted-foreground)',
                                      background: 'var(--muted)',
                                    }}
                                  >
                                    {$t(v.sx?.title)}
                                  </span>
                                  {$for(v, v.sx?.rows, 'r', (v) => (
                                    <>
                                      <div
                                        style={{
                                          display: 'flex',
                                          alignItems: 'baseline',
                                          justifyContent: 'space-between',
                                          gap: '12px',
                                          padding: '10px 14px',
                                          borderTop: '1px solid var(--border)',
                                        }}
                                      >
                                        <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.r?.k)}
                                        </span>
                                        <span
                                          style={{
                                            flex: '1 1 auto',
                                            minWidth: '0',
                                            textAlign: 'right',
                                            fontSize: '13px',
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
                              </>
                            ))}
                          </div>
                        </div>
                        {v.dt?.obHasMsgs ? (
                          <>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              {$for(v, v.dt?.obMsgs, 'm', (v) => (
                                <>
                                  <div
                                    style={$css(
                                      `padding:10px 14px;border-radius:14px;font-size:13px;line-height:20px;background:${v.m?.bg ?? ''};color:${v.m?.fg ?? ''};border:1px solid ${v.m?.bd ?? ''}`,
                                    )}
                                  >
                                    {$t(v.m?.t)}
                                  </div>
                                </>
                              ))}
                            </div>
                          </>
                        ) : null}
                      </>
                    ) : null}{' '}
                  </div>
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
                    <span
                      style={$css(
                        `margin-right:auto;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;white-space:nowrap;flex:none;border-radius:999px;font-size:12px;font-weight:500;background:${v.dt?.obBadge?.bg ?? ''};color:${v.dt?.obBadge?.fg ?? ''};border:1px solid ${v.dt?.obBadge?.bd ?? ''}`,
                      )}
                    >
                      <Ext $c={DS.Icon} name={v.dt?.obBadge?.icon} />
                      {$t(v.dt?.obBadge?.text)}
                    </span>
                    {v.dt?.obNoBack ? (
                      <>
                        <button
                          data-slot="button"
                          data-variant="outline"
                          onClick={v.dt?.obCancel}
                          style={{ height: '44px', borderRadius: '999px', padding: '0 20px' }}
                        >
                          {$t(v.dt?.obCancelLabel)}
                        </button>
                      </>
                    ) : null}
                    {v.dt?.obHasBack ? (
                      <>
                        <button
                          data-slot="button"
                          data-variant="outline"
                          onClick={v.dt?.obBack}
                          style={{ height: '44px', borderRadius: '999px', padding: '0 20px' }}
                        >
                          {$t(v.dt?.obBackLabel)}
                        </button>
                      </>
                    ) : null}
                    <button
                      data-slot="button"
                      data-variant="default"
                      disabled={v.dt?.obNextDisabled}
                      onClick={v.dt?.obNext}
                      style={{ height: '44px', borderRadius: '999px', padding: '0 24px' }}
                    >
                      {$t(v.dt?.obNextLabel)}
                    </button>
                  </div>
                </aside>
              </>
            ) : null}{' '}
            {v.toast ? (
              <>
                <div
                  data-ub-toast=""
                  role="status"
                  style={{
                    position: 'fixed',
                    right: '24px',
                    bottom: '24px',
                    zIndex: '50',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    padding: '14px 18px',
                    borderRadius: '16px',
                    background: 'var(--popover)',
                    color: 'var(--popover-foreground)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-lg)',
                    maxWidth: '360px',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.toastTitle)}</span>
                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{$t(v.toastText)}</span>
                </div>
              </>
            ) : null}
          </div>,
        ]}
      </Ext>
    </>
  );
}
