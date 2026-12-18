// Generated from reward-hub-v3.dc.html (template). Rendered against the values returned by logic.js#renderVals().
import React, { Fragment } from 'react';
import { $css, $cx, $for, $g, $helmet, $t, $val, Ext, $pseudo } from '../../runtime/dc.jsx';
import { DS } from '../../runtime/globals.js';
import RewardsCollectionsV3 from '../rewards-collections-v3/index.js';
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
  { tag: 'STYLE', i: 1, attrs: {}, text: head1 },
  { tag: 'STYLE', i: 2, attrs: {}, text: head2 },
  { tag: 'STYLE', i: 3, attrs: {}, text: head3 },
  { tag: 'STYLE', i: 4, attrs: {}, text: head4 },
];
const P0 = $pseudo('hover', 'border-color:color-mix(in oklab, var(--primary) 45%, var(--border))');
const P1 = $pseudo('hover', 'background:var(--accent, var(--muted))');

/** Page-level head tags of this screen (applied before renderVals so helper scripts exist). */
export const HEADS = [HEAD];

export default function RewardHubV3View(v, host) {
  return (
    <>
      {$helmet(host, HEAD)}
      <Ext $c={$g(v.shellName)} view={v.view} active="rewards" dark={v.dark} onToggleDark={v.toggleDark}>
        {[
          <div
            key={0}
            data-screen-label={`Reward Hub · ${v.screenRole ?? ''} · ${v.tabLabel ?? ''}`}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            {v.isAdmin ? (
              <>
                {v.admSdOff ? (
                  <>
                    <div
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
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '20px',
                          padding: '32px 36px 24px',
                        }}
                      >
                        {' '}
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '14px',
                            flex: '1 1 520px',
                            minWidth: '0',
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
                            }}
                          >
                            {'Reward Hub'}
                          </h1>{' '}
                          <span style={{ fontSize: '16px', lineHeight: '24px', color: 'rgba(255,255,255,.85)' }}>
                            {'LoyalCore Admin · View only'}
                          </span>{' '}
                        </div>{' '}
                        {v.addSrcOn ? (
                          <>
                            <button
                              type="button"
                              onClick={v.addSrc}
                              data-ds-new="Thêm nguồn quà: mở Integration Hub › Tạo nguồn kết nối, chọn sẵn loại Kho quà (15/12/2026)"
                              style={{
                                flex: 'none',
                                whiteSpace: 'nowrap',
                                height: '40px',
                                borderRadius: '999px',
                                padding: '0 18px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                border: 'none',
                                background: '#fff',
                                color: 'var(--primary)',
                                font: 'inherit',
                                fontSize: '14px',
                                fontWeight: '500',
                                cursor: 'pointer',
                              }}
                            >
                              <Ext $c={DS.Icon} name="plus" />
                              {'Add reward source'}
                            </button>
                          </>
                        ) : null}{' '}
                      </div>
                    </div>
                    <div
                      data-slot="alert"
                      data-no-desc-tip=""
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'flex-start',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: 'var(--status-info-bg, var(--muted))',
                        color: 'var(--status-info-fg, var(--foreground))',
                        border: '1px solid var(--status-info-border, var(--border))',
                      }}
                    >
                      <span aria-hidden="true" style={{ display: 'flex', paddingTop: '2px' }}>
                        <Ext $c={DS.Icon} name="eye" />
                      </span>
                      <span style={{ fontSize: '14px', lineHeight: '20px' }}>
                        {
                          'View only in MVP — Client Admins configure rewards, pricing and collections in their own workspace.'
                        }
                      </span>
                    </div>
                    <div
                      data-ub-metrics=""
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                        gap: '16px',
                      }}
                    >
                      {' '}
                      {$for(v, v.admKpis, 'k', (v) => (
                        <>
                          <div
                            style={{
                              minWidth: '0',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '10px',
                              padding: '20px 22px',
                              boxSizing: 'border-box',
                              borderRadius: '28px',
                              background: 'var(--glass-bg, var(--card))',
                              WebkitBackdropFilter: 'var(--glass-blur)',
                              backdropFilter: 'var(--glass-blur)',
                              border: '1px solid var(--glass-border, var(--border))',
                              boxShadow: 'var(--glass-shadow, none)',
                            }}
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
                                <Ext $c={DS.Icon} name={v.k?.icon} />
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
                                {$t(v.k?.label)}
                              </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                              <span
                                style={{
                                  fontSize: '30px',
                                  lineHeight: '38px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.02em',
                                  fontVariantNumeric: 'tabular-nums',
                                }}
                              >
                                {$t(v.k?.value)}
                              </span>
                              <span style={{ fontSize: '12px', lineHeight: '17px', color: 'var(--muted-foreground)' }}>
                                {$t(v.k?.sub)}
                              </span>
                            </div>
                          </div>
                        </>
                      ))}
                    </div>
                    <div
                      data-variant="line"
                      data-slot="tabs-list"
                      role="tablist"
                      data-ub-tabs=""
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
                      <div style={{ display: 'flex', gap: '2px', flex: '1 0 auto' }}>
                        {' '}
                        {$for(v, v.admTabs, 't', (v) => (
                          <>
                            {' '}
                            <button
                              role="tab"
                              data-slot="tabs-trigger"
                              data-state={v.t?.state}
                              aria-selected={v.t?.sel}
                              onClick={v.t?.go}
                              style={{
                                flex: '1 0 auto',
                                height: '40px',
                                padding: '0 16px',
                                borderRadius: '999px',
                                border: 'none',
                                boxShadow: 'none',
                                whiteSpace: 'nowrap',
                                gap: '6px',
                                justifyContent: 'center',
                              }}
                            >
                              {$t(v.t?.label)}
                            </button>{' '}
                          </>
                        ))}{' '}
                      </div>
                    </div>
                    {v.admTRw ? (
                      <>
                        {v.admS3 ? (
                          <>
                            <section
                              aria-label="Rewards"
                              data-ds-new="LoyalCore Admin · Reward Catalog: cùng tên tab/cột với Client Admin, chỉ xem"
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
                                boxShadow: 'var(--glass-shadow, none)',
                                minWidth: '0',
                              }}
                            >
                              {' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h2
                                  data-tip-title=""
                                  style={{
                                    margin: '0',
                                    fontSize: '19px',
                                    lineHeight: '26px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Reward Catalog'}
                                </h2>
                                <span data-as-tip="" style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                  {
                                    'Every reward from the connected sources, with the customer values clients apply to it.'
                                  }
                                </span>
                              </div>{' '}
                              <div
                                role="tablist"
                                aria-label="Reward type"
                                style={{
                                  alignSelf: 'flex-start',
                                  display: 'inline-flex',
                                  maxWidth: '100%',
                                  overflowX: 'auto',
                                  scrollbarWidth: 'none',
                                  gap: '4px',
                                  padding: '4px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                }}
                              >
                                {$for(v, v.admTypes, 'x', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="tab"
                                      aria-selected={v.x?.sel}
                                      onClick={v.x?.go}
                                      style={$css(
                                        `flex:none;height:32px;padding:0 14px;border-radius:999px;border:none;display:inline-flex;align-items:center;cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;background:${v.x?.bg ?? ''};color:${v.x?.fg ?? ''};box-shadow:${v.x?.sh ?? ''}`,
                                      )}
                                    >
                                      {$t(v.x?.label)}
                                    </button>
                                  </>
                                ))}
                              </div>{' '}
                              <div
                                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 12px' }}
                              >
                                <span
                                  style={{
                                    position: 'relative',
                                    display: 'flex',
                                    flex: '1 1 260px',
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
                                    value={$val(v.admQ)}
                                    onChange={v.admSetQ}
                                    placeholder="Reward, code or source"
                                    aria-label="Search rewards"
                                    style={{
                                      width: '100%',
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 16px 0 42px',
                                      boxSizing: 'border-box',
                                      background: 'var(--background)',
                                      color: 'var(--foreground)',
                                      border: '1px solid var(--input, var(--border))',
                                      font: 'inherit',
                                      fontSize: '14px',
                                    }}
                                  />
                                </span>
                                <span
                                  style={{
                                    position: 'relative',
                                    display: 'flex',
                                    flex: '0 1 200px',
                                    minWidth: '180px',
                                  }}
                                >
                                  <select
                                    data-slot="native-select"
                                    aria-label="Source"
                                    value={$val(v.admSrcF)}
                                    onChange={v.admSetSrcF}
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
                                    {$for(v, v.admSrcOpts, 'o', (v) => (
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
                                data-tbl-box=""
                                style={{
                                  margin: '0',
                                  border: '1px solid var(--border)',
                                  borderRadius: '16px',
                                  overflow: 'hidden',
                                  background: 'var(--background)',
                                }}
                              >
                                <div style={{ overflowX: 'auto' }}>
                                  <table
                                    data-slot="table"
                                    data-col-free=""
                                    style={{ width: '100%', minWidth: '1230px', tableLayout: 'fixed' }}
                                  >
                                    <thead data-slot="table-header">
                                      <tr data-slot="table-row">
                                        <th
                                          data-slot="table-head"
                                          style={{ paddingInline: '16px', paddingLeft: '28px', width: '250px' }}
                                        >
                                          {'Reward'}
                                        </th>
                                        <th data-slot="table-head" style={{ paddingInline: '16px', width: '140px' }}>
                                          {'Reward type'}
                                        </th>
                                        <th data-slot="table-head" style={{ paddingInline: '16px', width: '150px' }}>
                                          {'Reward source'}
                                        </th>
                                        <th
                                          data-slot="table-head"
                                          style={{ paddingInline: '16px', width: '120px', textAlign: 'right' }}
                                        >
                                          {'Face value'}
                                        </th>
                                        <th data-slot="table-head" style={{ paddingInline: '16px', width: '220px' }}>
                                          {'Customer value'}
                                        </th>
                                        <th data-slot="table-head" style={{ paddingInline: '16px', width: '200px' }}>
                                          {'Selling price'}
                                        </th>
                                        <th
                                          data-slot="table-head"
                                          style={{ paddingInline: '16px', paddingRight: '28px', width: '150px' }}
                                        >
                                          {'Status'}
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody data-slot="table-body">
                                      {' '}
                                      {v.admEmpty ? (
                                        <>
                                          <tr data-slot="table-row">
                                            <td
                                              data-slot="table-cell"
                                              colspan="7"
                                              style={{
                                                padding: '24px 16px',
                                                textAlign: 'center',
                                                color: 'var(--muted-foreground)',
                                              }}
                                            >
                                              {'No reward matches.'}
                                            </td>
                                          </tr>
                                        </>
                                      ) : null}{' '}
                                      {$for(v, v.admRows, 'r', (v) => (
                                        <>
                                          <tr
                                            data-slot="table-row"
                                            onClick={v.r?.open}
                                            style={{ cursor: 'pointer' }}
                                            title="View reward details"
                                          >
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                paddingInline: '16px',
                                                paddingLeft: '28px',
                                                whiteSpace: 'normal',
                                              }}
                                            >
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
                                                {v.r?.noBn ? (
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
                                                  <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>
                                                    {$t(v.r?.name)}
                                                  </span>
                                                  <span
                                                    style={{
                                                      fontSize: '12px',
                                                      lineHeight: '16px',
                                                      color: 'var(--muted-foreground)',
                                                      overflowWrap: 'anywhere',
                                                    }}
                                                  >
                                                    {$t(v.r?.brand)}
                                                  </span>
                                                </div>
                                              </div>
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ paddingInline: '16px', whiteSpace: 'normal' }}
                                            >
                                              {$t(v.r?.typeL)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ paddingInline: '16px', whiteSpace: 'normal' }}
                                            >
                                              {$t(v.r?.src)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{
                                                paddingInline: '16px',
                                                textAlign: 'right',
                                                fontVariantNumeric: 'tabular-nums',
                                                whiteSpace: 'nowrap',
                                              }}
                                            >
                                              {$t(v.r?.face3)}
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ paddingInline: '16px', whiteSpace: 'normal' }}
                                            >
                                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                {$for(v, v.r?.cvs, 'c', (v) => (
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
                                                        title={v.c?.prog}
                                                        style={{
                                                          display: 'inline-flex',
                                                          alignItems: 'center',
                                                          maxWidth: '100%',
                                                          height: '28px',
                                                          padding: '0 12px',
                                                          borderRadius: '999px',
                                                          border: '1px solid var(--border)',
                                                          background: 'var(--muted)',
                                                          color: 'var(--foreground)',
                                                          fontSize: '13px',
                                                          fontWeight: '500',
                                                          boxSizing: 'border-box',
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
                                                          {$t(v.c?.prog)}
                                                        </span>
                                                      </span>
                                                    </div>
                                                  </>
                                                ))}
                                                {v.r?.cvNone ? (
                                                  <>
                                                    <span
                                                      style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}
                                                    >
                                                      {'Not applied yet'}
                                                    </span>
                                                  </>
                                                ) : null}
                                              </div>
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ paddingInline: '16px', whiteSpace: 'nowrap' }}
                                            >
                                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                {$for(v, v.r?.cvs, 'c', (v) => (
                                                  <>
                                                    <div
                                                      style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        height: '40px',
                                                        fontVariantNumeric: 'tabular-nums',
                                                      }}
                                                    >
                                                      {$t(v.c?.val)}
                                                    </div>
                                                  </>
                                                ))}
                                                {v.r?.cvNone ? (
                                                  <>
                                                    <span style={{ color: 'var(--muted-foreground)' }}>{'—'}</span>
                                                  </>
                                                ) : null}
                                              </div>
                                            </td>
                                            <td
                                              data-slot="table-cell"
                                              style={{ paddingInline: '16px', paddingRight: '28px' }}
                                            >
                                              <span
                                                style={$css(
                                                  `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.r?.stTone ?? ''}-bg);color:var(--status-${v.r?.stTone ?? ''}-fg);border:1px solid var(--status-${v.r?.stTone ?? ''}-border, transparent)`,
                                                )}
                                              >
                                                <span
                                                  style={$css(
                                                    `width:6px;height:6px;border-radius:999px;background:var(--status-${v.r?.stTone ?? ''}-dot)`,
                                                  )}
                                                />
                                                {$t(v.r?.stL)}
                                              </span>
                                            </td>
                                          </tr>
                                        </>
                                      ))}{' '}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </section>
                          </>
                        ) : null}
                        {v.admNotS3 ? (
                          <>
                            <section
                              aria-label="Rewards"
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
                                boxShadow: 'var(--glass-shadow, none)',
                              }}
                            >
                              {' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h2
                                  data-tip-title=""
                                  style={{
                                    margin: '0',
                                    fontSize: '19px',
                                    lineHeight: '26px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Rewards by type'}
                                </h2>
                                <span data-as-tip="" style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                  {
                                    'Every reward from the connected sources, with the customer values clients apply to it.'
                                  }
                                </span>
                              </div>{' '}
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
                                <div
                                  role="tablist"
                                  aria-label="Reward type"
                                  style={{
                                    display: 'inline-flex',
                                    flexWrap: 'wrap',
                                    gap: '4px',
                                    padding: '4px',
                                    borderRadius: '999px',
                                    background: 'var(--muted)',
                                  }}
                                >
                                  {' '}
                                  {$for(v, v.admTypes, 'x', (v) => (
                                    <>
                                      <button
                                        type="button"
                                        role="tab"
                                        aria-selected={v.x?.sel}
                                        onClick={v.x?.go}
                                        style={$css(
                                          `height:32px;padding:0 14px;border-radius:999px;border:none;cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;background:${v.x?.bg ?? ''};color:${v.x?.fg ?? ''};box-shadow:${v.x?.sh ?? ''}`,
                                        )}
                                      >
                                        {$t(v.x?.label)}
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                            fontVariantNumeric: 'tabular-nums',
                                          }}
                                        >
                                          {$t(v.x?.n)}
                                        </span>
                                      </button>
                                    </>
                                  ))}{' '}
                                </div>{' '}
                                <span
                                  style={{
                                    position: 'relative',
                                    display: 'flex',
                                    flex: '0 1 320px',
                                    minWidth: '220px',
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
                                    value={$val(v.admQ)}
                                    onChange={v.admSetQ}
                                    placeholder="Reward, code or source"
                                    aria-label="Search rewards"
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
                                </span>{' '}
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
                                  data-col-free=""
                                  style={{ width: '100%', minWidth: '1000px', tableLayout: 'fixed' }}
                                >
                                  <thead data-slot="table-header">
                                    <tr data-slot="table-row">
                                      <th data-slot="table-head" style={{ width: '240px' }}>
                                        {'Reward name'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '170px' }}>
                                        {'Type'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '160px', whiteSpace: 'normal' }}>
                                        {'Source'}
                                      </th>
                                      <th
                                        data-slot="table-head"
                                        style={{ width: '120px', textAlign: 'right', whiteSpace: 'normal' }}
                                      >
                                        {'Face value'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '240px', whiteSpace: 'normal' }}>
                                        {'Customer values applied'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '130px' }}>
                                        {'Status'}
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody data-slot="table-body">
                                    {' '}
                                    {v.admEmpty ? (
                                      <>
                                        <tr data-slot="table-row">
                                          <td
                                            data-slot="table-cell"
                                            colspan="6"
                                            style={{ color: 'var(--muted-foreground)' }}
                                          >
                                            {'No reward matches.'}
                                          </td>
                                        </tr>
                                      </>
                                    ) : null}{' '}
                                    {$for(v, v.admRows, 'r', (v) => (
                                      <>
                                        <tr
                                          data-slot="table-row"
                                          onClick={v.r?.open}
                                          style={{ cursor: 'pointer' }}
                                          title="View reward details"
                                        >
                                          <td
                                            data-slot="table-cell"
                                            style={{ verticalAlign: 'top', whiteSpace: 'normal' }}
                                          >
                                            <div
                                              style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                minWidth: '0',
                                              }}
                                            >
                                              {v.r?.hasBn ? (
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
                                              {v.r?.noBn ? (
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
                                                <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>
                                                  {$t(v.r?.name)}
                                                </span>
                                                <span
                                                  style={{
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '12px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {$t(v.r?.id)}
                                                </span>
                                              </div>
                                            </div>
                                          </td>
                                          <td data-slot="table-cell" style={{ verticalAlign: 'top' }}>
                                            <span
                                              data-slot="badge"
                                              data-variant="secondary"
                                              style={{
                                                whiteSpace: 'nowrap',
                                                background: 'color-mix(in oklab, var(--primary) 10%, transparent)',
                                                color: 'var(--primary)',
                                              }}
                                            >
                                              {$t(v.r?.typeL)}
                                            </span>
                                          </td>
                                          <td
                                            data-slot="table-cell"
                                            style={{ verticalAlign: 'top', whiteSpace: 'normal' }}
                                          >
                                            {$t(v.r?.src)}
                                          </td>
                                          <td
                                            data-slot="table-cell"
                                            style={{
                                              verticalAlign: 'top',
                                              textAlign: 'right',
                                              fontVariantNumeric: 'tabular-nums',
                                              whiteSpace: 'normal',
                                            }}
                                          >
                                            {$t(v.r?.face)}
                                          </td>
                                          <td
                                            data-slot="table-cell"
                                            style={{ verticalAlign: 'top', whiteSpace: 'normal' }}
                                          >
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                              {$for(v, v.r?.cvShown, 'c', (v) => (
                                                <>
                                                  <span style={{ fontSize: '13px', lineHeight: '20px' }}>
                                                    <span style={{ fontWeight: '500' }}>{$t(v.c?.prog)}</span>
                                                    <span style={{ color: 'var(--muted-foreground)' }}>
                                                      <>
                                                        {' · '}
                                                        {$t(v.c?.val)}
                                                      </>
                                                    </span>
                                                  </span>
                                                </>
                                              ))}
                                              {v.r?.cvMore ? (
                                                <>
                                                  <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                                    {$t(v.r?.cvMoreT)}
                                                  </span>
                                                </>
                                              ) : null}
                                              {v.r?.cvNone ? (
                                                <>
                                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                                    {'Not applied yet'}
                                                  </span>
                                                </>
                                              ) : null}
                                            </div>
                                          </td>
                                          <td data-slot="table-cell" style={{ verticalAlign: 'top' }}>
                                            <span
                                              data-slot="badge"
                                              style={$css(
                                                `white-space:nowrap;background:${v.r?.stBg ?? ''};color:${v.r?.stFg ?? ''};border:1px solid ${v.r?.stBd ?? ''}`,
                                              )}
                                            >
                                              {$t(v.r?.stL)}
                                            </span>
                                          </td>
                                        </tr>
                                      </>
                                    ))}{' '}
                                  </tbody>
                                </table>
                              </div>
                            </section>
                          </>
                        ) : null}
                      </>
                    ) : null}
                    {v.admTSrc ? (
                      <>
                        {v.admS3 ? (
                          <>
                            <section
                              aria-label="Reward sources"
                              data-ds-new="LoyalCore Admin · Reward Sources align với Client Admin (tab loại nguồn, search, lọc trạng thái, nhóm, thẻ nguồn mới) · chỉ xem, không action"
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
                                boxShadow: 'var(--glass-shadow, none)',
                                minWidth: '0',
                              }}
                            >
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h2
                                  data-tip-title=""
                                  style={{
                                    margin: '0',
                                    fontSize: '19px',
                                    lineHeight: '26px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Reward sources'}
                                </h2>
                                <span data-as-tip="" style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                  {'Where rewards come from. Sources are connected in the Integration Hub.'}
                                </span>
                              </div>
                              <div
                                role="tablist"
                                aria-label="Source type"
                                style={{
                                  alignSelf: 'flex-start',
                                  display: 'inline-flex',
                                  maxWidth: '100%',
                                  overflowX: 'auto',
                                  scrollbarWidth: 'none',
                                  gap: '4px',
                                  padding: '4px',
                                  borderRadius: '999px',
                                  background: 'var(--muted)',
                                }}
                              >
                                {$for(v, v.admSrcV?.kinds, 't', (v) => (
                                  <>
                                    <button
                                      type="button"
                                      role="tab"
                                      aria-selected={v.t?.sel}
                                      onClick={v.t?.go}
                                      style={$css(
                                        `flex:none;height:32px;padding:0 14px;border-radius:999px;border:none;display:inline-flex;align-items:center;cursor:pointer;font:inherit;font-size:13px;font-weight:500;white-space:nowrap;background:${v.t?.bg ?? ''};color:${v.t?.fg ?? ''};box-shadow:${v.t?.sh ?? ''}`,
                                      )}
                                    >
                                      {$t(v.t?.l)}
                                    </button>
                                  </>
                                ))}
                              </div>
                              <div
                                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 12px' }}
                              >
                                <span
                                  style={{
                                    position: 'relative',
                                    display: 'flex',
                                    flex: '1 1 260px',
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
                                    value={$val(v.admSrcV?.q)}
                                    onChange={v.admSrcV?.setQ}
                                    onInput={v.admSrcV?.setQ}
                                    placeholder="Search source name, ID or reward type"
                                    aria-label="Search sources"
                                    style={{
                                      width: '100%',
                                      height: '40px',
                                      borderRadius: '999px',
                                      padding: '0 16px 0 42px',
                                      boxSizing: 'border-box',
                                      background: 'var(--background)',
                                      color: 'var(--foreground)',
                                      border: '1px solid var(--input, var(--border))',
                                      font: 'inherit',
                                      fontSize: '14px',
                                    }}
                                  />
                                </span>
                              </div>
                              {v.admSrcV?.avHas ? (
                                <>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,320px),1fr))',
                                      gap: '16px',
                                    }}
                                  >
                                    {$for(v, v.admSrcV?.av, 'x', (v) => (
                                      <>
                                        <div
                                          data-src-card=""
                                          data-ub-glass-card=""
                                          role="button"
                                          tabindex="0"
                                          aria-checked={v.x?.on}
                                          aria-label={`${v.x?.name ?? ''} details`}
                                          title="View source details"
                                          onClick={v.x?.pick}
                                          style={{
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'stretch',
                                            minHeight: '172px',
                                            borderRadius: '20px',
                                            border: '1px solid color-mix(in oklab, var(--primary) 14%, var(--border))',
                                            background: 'var(--background)',
                                            WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                                            backdropFilter: 'blur(18px) saturate(160%)',
                                            boxShadow:
                                              'inset 0 1px 0 color-mix(in oklab, #fff 70%, transparent), inset 0 -1px 0 color-mix(in oklab, var(--primary) 8%, transparent), 0 8px 24px -12px color-mix(in oklab, var(--primary) 28%, transparent)',
                                            overflow: 'hidden',
                                            position: 'relative',
                                            isolation: 'isolate',
                                          }}
                                        >
                                          <span
                                            aria-hidden="true"
                                            data-card-pattern=""
                                            style={{
                                              position: 'absolute',
                                              inset: '0',
                                              zIndex: '-1',
                                              pointerEvents: 'none',
                                              opacity: '.4',
                                              mixBlendMode: 'multiply',
                                              backgroundImage: "url('assets/brand/cv-card-pattern.png')",
                                              backgroundSize: 'cover',
                                              backgroundPosition: 'right center',
                                              WebkitMaskImage:
                                                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,.12) 30%, rgba(0,0,0,.55) 65%, #000 100%)',
                                              maskImage:
                                                'linear-gradient(90deg, transparent 0%, rgba(0,0,0,.12) 30%, rgba(0,0,0,.55) 65%, #000 100%)',
                                            }}
                                          />
                                          <span
                                            aria-hidden="true"
                                            data-src-art=""
                                            data-ds-new="Artwork theo loại nguồn ở góc trái dưới thẻ source, xám; hover thẻ chuyển tím nhạt"
                                            style={{
                                              position: 'absolute',
                                              left: '-18px',
                                              bottom: '-22px',
                                              zIndex: '-1',
                                              display: 'flex',
                                              pointerEvents: 'none',
                                            }}
                                          >
                                            <svg
                                              width="112"
                                              height="112"
                                              viewBox="0 0 240 240"
                                              fill="none"
                                              xmlns="http://www.w3.org/2000/svg"
                                            >
                                              <ellipse cx="128" cy="226" rx="92" ry="12" fill="#000" opacity=".06" />
                                              <polygon points="40,122 120,162 120,228 40,188" fill="var(--a3)" />
                                              <polygon points="120,162 200,122 200,188 120,228" fill="var(--a2)" />
                                              <polygon points="76,140 92,148 92,216 76,208" fill="var(--a4)" />
                                              <polygon points="148,148 164,140 164,208 148,216" fill="var(--a3)" />
                                              <polygon points="30,108 120,153 120,170 30,125" fill="var(--a3)" />
                                              <polygon points="120,153 210,108 210,125 120,170" fill="var(--a2)" />
                                              <polygon points="30,108 120,63 210,108 120,153" fill="var(--a1)" />
                                              <polygon
                                                points="64,91 154,136 170,128 80,83"
                                                fill="var(--a3)"
                                                opacity=".9"
                                              />
                                              <polygon
                                                points="86,128 176,83 160,75 70,120"
                                                fill="var(--a3)"
                                                opacity=".9"
                                              />
                                              <ellipse
                                                cx="98"
                                                cy="88"
                                                rx="26"
                                                ry="14"
                                                transform="rotate(-28 98 88)"
                                                fill="var(--a3)"
                                              />
                                              <ellipse
                                                cx="142"
                                                cy="88"
                                                rx="26"
                                                ry="14"
                                                transform="rotate(28 142 88)"
                                                fill="var(--a2)"
                                              />
                                              <ellipse
                                                cx="98"
                                                cy="86"
                                                rx="14"
                                                ry="6"
                                                transform="rotate(-28 98 86)"
                                                fill="var(--a1)"
                                                opacity=".7"
                                              />
                                              <ellipse
                                                cx="142"
                                                cy="86"
                                                rx="14"
                                                ry="6"
                                                transform="rotate(28 142 86)"
                                                fill="var(--a1)"
                                                opacity=".7"
                                              />
                                              <circle cx="120" cy="102" r="13" fill="var(--a4)" />
                                              <circle cx="116" cy="98" r="5" fill="var(--a2)" opacity=".8" />
                                            </svg>
                                          </span>
                                          <div
                                            style={{
                                              flex: '1',
                                              minWidth: '0',
                                              display: 'flex',
                                              flexDirection: 'column',
                                              gap: '14px',
                                              padding: '16px 18px',
                                            }}
                                          >
                                            <div
                                              style={{
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                gap: '12px',
                                                minHeight: '62px',
                                              }}
                                            >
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
                                                    fontSize: '16px',
                                                    lineHeight: '24px',
                                                    fontWeight: '600',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                  title={v.x?.name}
                                                >
                                                  {$t(v.x?.name)}
                                                </span>
                                                <span
                                                  data-no-desc-tip=""
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '18px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  <>
                                                    {'ID: '}
                                                    {$t(v.x?.id)}
                                                  </>
                                                </span>
                                                <span
                                                  data-no-desc-tip=""
                                                  title={v.x?.provides}
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '18px',
                                                    color: 'var(--muted-foreground)',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                  }}
                                                >
                                                  {$t(v.x?.provides)}
                                                </span>
                                                <span
                                                  data-no-desc-tip=""
                                                  style={{
                                                    fontSize: '12px',
                                                    lineHeight: '18px',
                                                    color: 'var(--muted-foreground)',
                                                  }}
                                                >
                                                  {$t(v.x?.cnt)}
                                                </span>
                                              </div>
                                              <span
                                                style={$css(
                                                  `flex:none;display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.x?.tone ?? ''}-bg);color:var(--status-${v.x?.tone ?? ''}-fg);border:1px solid var(--status-${v.x?.tone ?? ''}-border, transparent)`,
                                                )}
                                              >
                                                <span
                                                  style={$css(
                                                    `width:6px;height:6px;border-radius:999px;background:var(--status-${v.x?.tone ?? ''}-dot)`,
                                                  )}
                                                />
                                                {$t(v.x?.stL)}
                                              </span>
                                            </div>
                                            {v.x?.cliHas ? (
                                              <>
                                                <div
                                                  data-ds-new="Số client đang kết nối + tổng budget, góc phải dưới"
                                                  style={{
                                                    display: 'flex',
                                                    justifyContent: 'flex-end',
                                                    marginTop: 'auto',
                                                  }}
                                                >
                                                  <span
                                                    style={{
                                                      display: 'inline-flex',
                                                      alignItems: 'center',
                                                      gap: '6px',
                                                      height: '32px',
                                                      padding: '0 12px',
                                                      borderRadius: '999px',
                                                      background:
                                                        'color-mix(in oklab, var(--primary) 8%, var(--background))',
                                                      color: 'var(--foreground)',
                                                      fontSize: '13px',
                                                      fontWeight: '500',
                                                      whiteSpace: 'nowrap',
                                                    }}
                                                  >
                                                    <Ext $c={DS.Icon} name="users" size="14" />
                                                    {$t(v.x?.cliT)}
                                                  </span>
                                                </div>
                                              </>
                                            ) : null}
                                          </div>
                                        </div>
                                      </>
                                    ))}
                                  </div>
                                </>
                              ) : null}
                              {v.admSrcV?.none ? (
                                <>
                                  <div
                                    style={{
                                      padding: '32px 16px',
                                      border: '1px dashed var(--border)',
                                      borderRadius: '16px',
                                      textAlign: 'center',
                                      fontSize: '14px',
                                      color: 'var(--muted-foreground)',
                                    }}
                                  >
                                    {'No source matches.'}
                                  </div>
                                </>
                              ) : null}
                            </section>
                          </>
                        ) : null}
                        {v.admNotS3 ? (
                          <>
                            <section
                              aria-label="Reward sources"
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
                                boxShadow: 'var(--glass-shadow, none)',
                              }}
                            >
                              {' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <h2
                                  data-tip-title=""
                                  style={{
                                    margin: '0',
                                    fontSize: '19px',
                                    lineHeight: '26px',
                                    fontWeight: '600',
                                    letterSpacing: '-0.015em',
                                  }}
                                >
                                  {'Reward sources'}
                                </h2>
                                <span data-as-tip="" style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                                  {'Where rewards come from. Sources are connected in the Integration Hub.'}
                                </span>
                              </div>{' '}
                              <div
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
                                  data-col-free=""
                                  style={{ width: '100%', minWidth: '900px', tableLayout: 'fixed' }}
                                >
                                  <thead data-slot="table-header">
                                    <tr data-slot="table-row">
                                      <th data-slot="table-head" style={{ width: '260px' }}>
                                        {'Source'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '300px' }}>
                                        {'Reward types'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '120px', textAlign: 'right' }}>
                                        {'Number of rewards'}
                                      </th>
                                      <th data-slot="table-head" style={{ width: '180px' }}>
                                        {'Status'}
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody data-slot="table-body">
                                    {' '}
                                    {$for(v, v.admSrc, 'x', (v) => (
                                      <>
                                        <tr data-slot="table-row">
                                          <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                              <span style={{ fontWeight: '500' }}>{$t(v.x?.name)}</span>
                                              <span
                                                style={{
                                                  fontFamily: 'var(--font-mono)',
                                                  fontSize: '12px',
                                                  color: 'var(--muted-foreground)',
                                                }}
                                              >
                                                {$t(v.x?.id)}
                                              </span>
                                            </div>
                                          </td>
                                          <td data-slot="table-cell" style={{ whiteSpace: 'normal' }}>
                                            {$t(v.x?.provides)}
                                          </td>
                                          <td
                                            data-slot="table-cell"
                                            style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
                                          >
                                            {$t(v.x?.n)}
                                          </td>
                                          <td data-slot="table-cell">
                                            <span
                                              data-slot="badge"
                                              style={$css(
                                                `white-space:nowrap;background:${v.x?.stBg ?? ''};color:${v.x?.stFg ?? ''};border:1px solid ${v.x?.stBd ?? ''}`,
                                              )}
                                            >
                                              {$t(v.x?.st)}
                                            </span>
                                          </td>
                                        </tr>
                                      </>
                                    ))}{' '}
                                  </tbody>
                                </table>
                              </div>
                            </section>
                          </>
                        ) : null}
                      </>
                    ) : null}
                  </>
                ) : null}
                {v.admSdOn ? (
                  <>
                    <div
                      data-ds-new="LoyalCore Admin · trang chi tiết nguồn quà (Overview / Rewards / Clients), chỉ xem"
                      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
                    >
                      <nav
                        aria-label="Breadcrumb"
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}
                      >
                        <button
                          type="button"
                          onClick={v.admSd?.back}
                          style={{
                            border: 'none',
                            background: 'none',
                            padding: '0',
                            font: 'inherit',
                            color: 'var(--muted-foreground)',
                            cursor: 'pointer',
                          }}
                        >
                          {'Reward Hub'}
                        </button>
                        <span aria-hidden="true" style={{ display: 'flex', color: 'var(--muted-foreground)' }}>
                          <Ext $c={DS.Icon} name="chevron-right" />
                        </span>
                        <span style={{ fontWeight: '500' }}>{$t(v.admSd?.crumb)}</span>
                      </nav>
                      <div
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
                        />
                        <div
                          style={{
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '14px',
                            padding: '28px 36px 32px',
                          }}
                        >
                          <button
                            type="button"
                            onClick={v.admSd?.back}
                            style={{
                              alignSelf: 'flex-start',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              height: '32px',
                              padding: '0 14px',
                              borderRadius: '999px',
                              border: '1px solid rgba(255,255,255,.4)',
                              background: 'rgba(255,255,255,.08)',
                              color: '#fff',
                              font: 'inherit',
                              fontSize: '14px',
                              fontWeight: '500',
                              cursor: 'pointer',
                            }}
                          >
                            <Ext $c={DS.Icon} name="arrow-left" />
                            {'Back'}
                          </button>
                          <h1
                            style={{
                              margin: '0',
                              fontSize: '36px',
                              lineHeight: '44px',
                              fontWeight: '600',
                              letterSpacing: '-0.03em',
                            }}
                          >
                            {$t(v.admSd?.name)}
                          </h1>
                          <span style={{ fontSize: '15px', lineHeight: '22px', color: 'rgba(255,255,255,.85)' }}>
                            {$t(v.admSd?.meta)}
                          </span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={$css(
                                `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.admSd?.tone ?? ''}-bg);color:var(--status-${v.admSd?.tone ?? ''}-fg);border:1px solid var(--status-${v.admSd?.tone ?? ''}-border, transparent)`,
                              )}
                            >
                              <span
                                style={$css(
                                  `width:6px;height:6px;border-radius:999px;background:var(--status-${v.admSd?.tone ?? ''}-dot)`,
                                )}
                              />
                              {$t(v.admSd?.stL)}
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
                                border: '1px solid rgba(255,255,255,.5)',
                                color: '#fff',
                              }}
                            >
                              {'View only'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        data-variant="line"
                        data-slot="tabs-list"
                        role="tablist"
                        data-ub-tabs=""
                        aria-label="Source sections"
                        style={{
                          alignSelf: 'stretch',
                          width: '100%',
                          flex: 'none',
                          display: 'flex',
                          justifyContent: 'flex-start',
                          alignItems: 'stretch',
                          gap: '4px',
                          padding: '0',
                          borderBottom: '1px solid var(--border)',
                          overflowX: 'auto',
                          scrollbarWidth: 'none',
                          boxSizing: 'border-box',
                          height: 'auto',
                          borderRadius: '0',
                        }}
                      >
                        {$for(v, v.admSd?.tabs, 't', (v) => (
                          <>
                            <button
                              role="tab"
                              data-slot="tabs-trigger"
                              data-state={v.t?.st}
                              aria-selected={v.t?.sel}
                              onClick={v.t?.go}
                              style={{
                                flex: 'none',
                                height: '40px',
                                padding: '0 16px',
                                border: 'none',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {$t(v.t?.l)}
                            </button>
                          </>
                        ))}
                      </div>
                      {v.admSd?.isOv ? (
                        <>
                          <section
                            aria-label="Summary"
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
                              boxShadow: 'var(--glass-shadow, none)',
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
                              {'Summary'}
                            </h2>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-start' }}>
                              <div
                                style={{
                                  flex: '1 1 360px',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  padding: '16px 18px',
                                  borderRadius: '20px',
                                  border: '1px solid var(--border)',
                                  background: 'var(--card)',
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    paddingBottom: '12px',
                                    borderBottom: '1px solid var(--border)',
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: '32px',
                                      height: '32px',
                                      borderRadius: '10px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                      color: 'var(--primary)',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="database" />
                                  </span>
                                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{'Source'}</span>
                                </div>
                                {$for(v, v.admSd?.l, 'r', (v) => (
                                  <>
                                    <div
                                      style={$css(
                                        `display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:12px;padding:12px 0;border-bottom:${v.r?.bd ?? ''};font-size:14px;line-height:20px`,
                                      )}
                                    >
                                      <span style={{ color: 'var(--muted-foreground)' }}>{$t(v.r?.k)}</span>
                                      <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>{$t(v.r?.v)}</span>
                                    </div>
                                  </>
                                ))}
                              </div>
                              <div
                                style={{
                                  flex: '1 1 360px',
                                  minWidth: '0',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  padding: '16px 18px',
                                  borderRadius: '20px',
                                  border: '1px solid var(--border)',
                                  background: 'var(--card)',
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    paddingBottom: '12px',
                                    borderBottom: '1px solid var(--border)',
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      width: '32px',
                                      height: '32px',
                                      borderRadius: '10px',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: 'color-mix(in oklab, var(--primary) 12%, transparent)',
                                      color: 'var(--primary)',
                                    }}
                                  >
                                    <Ext $c={DS.Icon} name="activity" />
                                  </span>
                                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{'Usage'}</span>
                                </div>
                                {$for(v, v.admSd?.r, 'r', (v) => (
                                  <>
                                    <div
                                      style={$css(
                                        `display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr);gap:12px;padding:12px 0;border-bottom:${v.r?.bd ?? ''};font-size:14px;line-height:20px`,
                                      )}
                                    >
                                      <span style={{ color: 'var(--muted-foreground)' }}>{$t(v.r?.k)}</span>
                                      <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>{$t(v.r?.v)}</span>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </div>
                          </section>
                        </>
                      ) : null}
                      {v.admSd?.isRw ? (
                        <>
                          <section
                            aria-label="Rewards from this source"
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
                              boxShadow: 'var(--glass-shadow, none)',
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
                              {'Rewards'}
                            </h2>
                            {v.admSd?.rwHas ? (
                              <>
                                <div
                                  data-tbl-box=""
                                  data-no-toolbar=""
                                  style={{
                                    margin: '0',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: 'var(--background)',
                                  }}
                                >
                                  <div style={{ overflowX: 'auto' }}>
                                    <table
                                      data-slot="table"
                                      data-col-free=""
                                      style={{ width: '100%', minWidth: '900px', tableLayout: 'fixed' }}
                                    >
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '16px', paddingLeft: '28px', width: '280px' }}
                                          >
                                            {'Reward'}
                                          </th>
                                          <th data-slot="table-head" style={{ paddingInline: '16px', width: '150px' }}>
                                            {'Reward type'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '16px', width: '130px', textAlign: 'right' }}
                                          >
                                            {'Face value'}
                                          </th>
                                          <th data-slot="table-head" style={{ paddingInline: '16px' }}>
                                            {'Customer values applied'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '16px', paddingRight: '28px', width: '150px' }}
                                          >
                                            {'Status'}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {$for(v, v.admSd?.rws, 'r', (v) => (
                                          <>
                                            <tr
                                              data-slot="table-row"
                                              onClick={v.r?.open}
                                              style={{ cursor: 'pointer' }}
                                              title="View reward details"
                                            >
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  paddingInline: '16px',
                                                  paddingLeft: '28px',
                                                  whiteSpace: 'normal',
                                                }}
                                              >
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
                                                  {v.r?.noBn ? (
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
                                                    <span style={{ fontWeight: '500', overflowWrap: 'anywhere' }}>
                                                      {$t(v.r?.name)}
                                                    </span>
                                                    <span
                                                      style={{
                                                        fontFamily: 'var(--font-mono)',
                                                        fontSize: '12px',
                                                        color: 'var(--muted-foreground)',
                                                      }}
                                                    >
                                                      {$t(v.r?.id)}
                                                    </span>
                                                  </div>
                                                </div>
                                              </td>
                                              <td data-slot="table-cell" style={{ paddingInline: '16px' }}>
                                                {$t(v.r?.typeL)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  paddingInline: '16px',
                                                  textAlign: 'right',
                                                  fontVariantNumeric: 'tabular-nums',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {$t(v.r?.face3)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '16px', whiteSpace: 'normal' }}
                                              >
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                                  {$for(v, v.r?.cvShown, 'c', (v) => (
                                                    <>
                                                      <span style={{ fontSize: '13px', lineHeight: '20px' }}>
                                                        <span style={{ fontWeight: '500' }}>{$t(v.c?.prog)}</span>
                                                        <span style={{ color: 'var(--muted-foreground)' }}>
                                                          <>
                                                            {' · '}
                                                            {$t(v.c?.val)}
                                                          </>
                                                        </span>
                                                      </span>
                                                    </>
                                                  ))}
                                                  {v.r?.cvMore ? (
                                                    <>
                                                      <span
                                                        style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}
                                                      >
                                                        {$t(v.r?.cvMoreT)}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                  {v.r?.cvNone ? (
                                                    <>
                                                      <span
                                                        style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}
                                                      >
                                                        {'Not applied yet'}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </div>
                                              </td>
                                              <td data-slot="table-cell" style={{ paddingInline: '16px' }}>
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.r?.stTone ?? ''}-bg);color:var(--status-${v.r?.stTone ?? ''}-fg);border:1px solid var(--status-${v.r?.stTone ?? ''}-border, transparent)`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:var(--status-${v.r?.stTone ?? ''}-dot)`,
                                                    )}
                                                  />
                                                  {$t(v.r?.stL)}
                                                </span>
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
                            {v.admSd?.rwNone ? (
                              <>
                                <div
                                  style={{
                                    padding: '32px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {'No reward from this source yet.'}
                                </div>
                              </>
                            ) : null}
                          </section>
                        </>
                      ) : null}
                      {v.admSd?.isCl ? (
                        <>
                          <section
                            aria-label="Connected clients"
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
                              boxShadow: 'var(--glass-shadow, none)',
                              minWidth: '0',
                            }}
                          >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <h2
                                style={{
                                  margin: '0',
                                  fontSize: '19px',
                                  lineHeight: '26px',
                                  fontWeight: '600',
                                  letterSpacing: '-0.015em',
                                }}
                              >
                                {'Connected clients'}
                              </h2>
                            </div>
                            {v.admSd?.cliHas ? (
                              <>
                                <div
                                  data-tbl-box=""
                                  data-no-toolbar=""
                                  style={{
                                    margin: '0',
                                    border: '1px solid var(--border)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: 'var(--background)',
                                  }}
                                >
                                  <div style={{ overflowX: 'auto' }}>
                                    <table data-slot="table" style={{ width: '100%', minWidth: '760px' }}>
                                      <thead data-slot="table-header">
                                        <tr data-slot="table-row">
                                          <th data-slot="table-head" style={{ paddingInline: '16px', width: '220px' }}>
                                            {'Client'}
                                          </th>
                                          <th data-slot="table-head" style={{ paddingInline: '16px' }}>
                                            {'Connection'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '16px', width: '90px', textAlign: 'right' }}
                                          >
                                            {'Rewards'}
                                          </th>
                                          <th
                                            data-slot="table-head"
                                            style={{ paddingInline: '16px', width: '170px', textAlign: 'right' }}
                                          >
                                            {'Budget'}
                                          </th>
                                          <th data-slot="table-head" style={{ paddingInline: '16px', width: '150px' }}>
                                            {'Status'}
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody data-slot="table-body">
                                        {$for(v, v.admSd?.cli, 'c', (v) => (
                                          <>
                                            <tr data-slot="table-row">
                                              <td data-slot="table-cell" style={{ paddingInline: '16px' }}>
                                                <span
                                                  style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '10px',
                                                    minWidth: '0',
                                                  }}
                                                >
                                                  <img
                                                    src={v.c?.logo}
                                                    alt=""
                                                    data-ds-new="Logo client thay chữ viết tắt"
                                                    style={{
                                                      flex: 'none',
                                                      width: '32px',
                                                      height: '32px',
                                                      borderRadius: '8px',
                                                      objectFit: 'cover',
                                                      background: '#fff',
                                                      border: '1px solid var(--border)',
                                                      boxSizing: 'border-box',
                                                      display: 'block',
                                                    }}
                                                  />
                                                  <span style={{ fontWeight: '500' }}>{$t(v.c?.cl)}</span>
                                                </span>
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{ paddingInline: '16px', whiteSpace: 'normal' }}
                                              >
                                                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                                  <span>{$t(v.c?.src)}</span>
                                                  <span
                                                    style={{
                                                      fontFamily: 'var(--font-mono)',
                                                      fontSize: '12px',
                                                      color: 'var(--muted-foreground)',
                                                    }}
                                                  >
                                                    {$t(v.c?.app)}
                                                  </span>
                                                  <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                                    <>
                                                      {'Synced '}
                                                      {$t(v.c?.at)}
                                                    </>
                                                  </span>
                                                </span>
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  paddingInline: '16px',
                                                  textAlign: 'right',
                                                  fontVariantNumeric: 'tabular-nums',
                                                }}
                                              >
                                                {$t(v.c?.n)}
                                              </td>
                                              <td
                                                data-slot="table-cell"
                                                style={{
                                                  paddingInline: '16px',
                                                  textAlign: 'right',
                                                  fontVariantNumeric: 'tabular-nums',
                                                  whiteSpace: 'nowrap',
                                                }}
                                              >
                                                {$t(v.c?.bud)}
                                              </td>
                                              <td data-slot="table-cell" style={{ paddingInline: '16px' }}>
                                                <span
                                                  style={$css(
                                                    `display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--status-${v.c?.tone ?? ''}-bg);color:var(--status-${v.c?.tone ?? ''}-fg);border:1px solid var(--status-${v.c?.tone ?? ''}-border, transparent)`,
                                                  )}
                                                >
                                                  <span
                                                    style={$css(
                                                      `width:6px;height:6px;border-radius:999px;background:var(--status-${v.c?.tone ?? ''}-dot)`,
                                                    )}
                                                  />
                                                  {$t(v.c?.st)}
                                                </span>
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
                            {v.admSd?.cliNone ? (
                              <>
                                <div
                                  style={{
                                    padding: '32px 16px',
                                    border: '1px dashed var(--border)',
                                    borderRadius: '16px',
                                    textAlign: 'center',
                                    fontSize: '14px',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {'No client has connected this source yet.'}
                                </div>
                              </>
                            ) : null}
                          </section>
                        </>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {v.admRdOn ? (
                  <>
                    <div
                      data-ds-new="LoyalCore Admin · chi tiết quà dùng đúng trang chi tiết của Client Admin (rewards-collections-v3, readOnly: ẩn Edit / Refresh / mọi nút sửa cấu hình)"
                      style={{ minWidth: '0' }}
                    >
                      <RewardsCollectionsV3
                        embed={true}
                        s3={true}
                        readOnly={true}
                        openId={v.admRd?.rcId}
                        extReward={v.admRd?.ext}
                        backLabel={v.admRd?.backL}
                        onClose={v.admRd?.back}
                      />
                    </div>
                  </>
                ) : null}
                {v.admSheet ? (
                  <>
                    {' '}
                    <div data-slot="sheet-overlay" data-state="open" onClick={v.admClose} />{' '}
                    <div
                      data-slot="sheet-content"
                      data-side="right"
                      data-state="open"
                      style={{ width: 'min(560px,100vw)', maxWidth: 'none', overflowY: 'auto', gap: '16px' }}
                    >
                      {' '}
                      <div data-slot="sheet-header">
                        <div data-slot="sheet-title">{$t(v.admSel?.name)}</div>
                        <div data-slot="sheet-description">
                          <>
                            {$t(v.admSel?.id)}
                            {' · '}
                            {$t(v.admSel?.typeL)}
                          </>
                        </div>
                      </div>{' '}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '0 16px 16px' }}>
                        {' '}
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
                            gap: '12px 16px',
                            padding: '16px',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                          }}
                        >
                          {' '}
                          {$for(v, v.admSel?.info, 'i', (v) => (
                            <>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{$t(v.i?.k)}</span>
                                <span style={{ fontSize: '14px', fontWeight: '500', overflowWrap: 'anywhere' }}>
                                  {$t(v.i?.v)}
                                </span>
                              </div>
                            </>
                          ))}{' '}
                        </div>{' '}
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            padding: '16px',
                            border: '1px solid var(--border)',
                            borderRadius: '16px',
                          }}
                        >
                          {' '}
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{'Customer values applied'}</span>{' '}
                          {v.admSel?.cvNone ? (
                            <>
                              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                {'No client applies a customer value to this reward yet.'}
                              </span>
                            </>
                          ) : null}{' '}
                          {v.admSel?.cvHas ? (
                            <>
                              <div
                                style={{
                                  display: 'flex',
                                  flexDirection: 'column',
                                  border: '1px solid var(--border)',
                                  borderRadius: '12px',
                                  overflow: 'hidden',
                                }}
                              >
                                {$for(v, v.admSel?.cvs, 'c', (v) => (
                                  <>
                                    <div
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px 14px',
                                        borderBottom: '1px solid var(--border)',
                                      }}
                                    >
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '2px',
                                          flex: '1 1 auto',
                                          minWidth: '0',
                                        }}
                                      >
                                        <span style={{ fontWeight: '500' }}>{$t(v.c?.prog)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          <>
                                            {$t(v.c?.client)}
                                            {' · '}
                                            {$t(v.c?.method)}
                                            {' · '}
                                            {$t(v.c?.ver)}
                                          </>
                                        </span>
                                      </div>
                                      <span
                                        style={{
                                          fontSize: '14px',
                                          fontWeight: '500',
                                          fontVariantNumeric: 'tabular-nums',
                                          textAlign: 'right',
                                          overflowWrap: 'anywhere',
                                          maxWidth: '45%',
                                        }}
                                      >
                                        {$t(v.c?.val)}
                                      </span>
                                      <span
                                        data-slot="badge"
                                        style={$css(
                                          `flex:none;white-space:nowrap;background:${v.c?.stBg ?? ''};color:${v.c?.stFg ?? ''};border:1px solid ${v.c?.stBd ?? ''}`,
                                        )}
                                      >
                                        {$t(v.c?.st)}
                                      </span>
                                    </div>
                                  </>
                                ))}
                              </div>
                            </>
                          ) : null}{' '}
                        </div>{' '}
                      </div>{' '}
                      <div
                        data-slot="sheet-footer"
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'flex-end',
                          gap: '8px',
                          padding: '0 16px 96px',
                        }}
                      >
                        <button
                          type="button"
                          data-slot="button"
                          data-variant="outline"
                          onClick={v.admClose}
                          style={{
                            width: 'auto',
                            flex: 'none',
                            height: '40px',
                            borderRadius: '999px',
                            padding: '0 18px',
                          }}
                        >
                          {'Close'}
                        </button>
                      </div>{' '}
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
            {v.notAdmin ? (
              <>
                <div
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
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '20px',
                      padding: '32px 36px 24px',
                    }}
                  >
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '14px',
                        flex: '1 1 520px',
                        minWidth: '0',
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
                        }}
                      >
                        {'Reward Hub'}
                      </h1>{' '}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {' '}
                        <span
                          role="img"
                          aria-label="Techcombank"
                          style={{
                            width: '40px',
                            height: '40px',
                            flex: 'none',
                            boxSizing: 'border-box',
                            padding: '6px',
                            borderRadius: '12px',
                            backgroundColor: '#fff',
                            backgroundImage: "url('assets/logo-ngan-hang/techcombank-square.svg')",
                            backgroundSize: 'contain',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center',
                            backgroundOrigin: 'content-box',
                          }}
                        />{' '}
                        <span style={{ fontSize: '20px', lineHeight: '28px', fontWeight: '600' }}>
                          {'Techcombank'}
                        </span>{' '}
                      </div>{' '}
                    </div>{' '}
                  </div>
                </div>
                <div
                  data-variant="line"
                  data-slot="tabs-list"
                  role="tablist"
                  data-ub-tabs=""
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
                  <div style={{ display: 'flex', gap: '2px', flex: '1 0 auto' }}>
                    {' '}
                    {$for(v, v.tabs, 't', (v) => (
                      <>
                        {' '}
                        <button
                          role="tab"
                          data-slot="tabs-trigger"
                          data-state={v.t?.state}
                          onClick={v.t?.go}
                          style={{
                            flex: '1 0 auto',
                            height: '40px',
                            padding: '0 16px',
                            borderRadius: '999px',
                            border: 'none',
                            boxShadow: 'none',
                            whiteSpace: 'nowrap',
                            gap: '6px',
                            justifyContent: 'center',
                          }}
                        >
                          {$t(v.t?.label)}
                          {v.t?.hasCount ? (
                            <>
                              <span
                                style={{
                                  minWidth: '18px',
                                  height: '18px',
                                  padding: '0 5px',
                                  borderRadius: '999px',
                                  background: 'var(--tc-600)',
                                  color: '#fff',
                                  fontSize: '11px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                {$t(v.t?.count)}
                              </span>
                            </>
                          ) : null}
                        </button>{' '}
                      </>
                    ))}{' '}
                  </div>
                </div>
                {v.tPool ? (
                  <>
                    {' '}
                    <div
                      data-ub-metrics=""
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
                        gap: '16px',
                      }}
                    >
                      {' '}
                      {$for(v, v.kpis, 'k', (v) => (
                        <>
                          <button
                            type="button"
                            onClick={v.k?.go}
                            style={$css(
                              `min-width:0;display:flex;flex-direction:column;gap:10px;padding:20px 22px;box-sizing:border-box;border-radius:28px;background:var(--glass-bg, var(--card));-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);border:1px solid ${v.k?.mc?.bd ?? ''};box-shadow:var(--glass-shadow, none);text-align:left;font:inherit;color:var(--foreground);cursor:pointer;transition:border-color .15s ease`,
                            )}
                            className={$cx(undefined, P0)}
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
                          </button>
                        </>
                      ))}{' '}
                    </div>{' '}
                    <div data-slot="card" style={{ gap: '16px' }}>
                      {' '}
                      <div data-slot="card-header">
                        {' '}
                        <div data-slot="card-title">{'My reward pool'}</div>{' '}
                        <div data-slot="card-description">
                          {
                            'Rewards LoyalCore has granted to Techcombank. Follow the 7 steps to turn each one into a customer benefit.'
                          }
                        </div>{' '}
                        <div data-slot="card-action">
                          <button
                            data-slot="button"
                            data-variant="default"
                            data-size="sm"
                            onClick={v.openApply}
                            style={{ background: 'var(--tc-600)', color: '#fff' }}
                          >
                            {'Apply pricing policy'}
                          </button>
                        </div>{' '}
                      </div>{' '}
                      <div
                        data-slot="card-content"
                        style={{ display: 'flex', flexDirection: 'column', gap: '18px', minWidth: '0' }}
                      >
                        {' '}
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))',
                            gap: '10px',
                          }}
                        >
                          {' '}
                          {$for(v, v.pipeline, 'p', (v) => (
                            <>
                              {' '}
                              <button
                                onClick={v.p?.go}
                                style={$css(
                                  `position:relative;display:flex;flex-direction:column;gap:4px;align-items:flex-start;text-align:left;padding:12px 14px;border-radius:12px;border:1px solid ${v.p?.border ?? ''};background:${v.p?.bg ?? ''};cursor:pointer;color:var(--foreground)`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    letterSpacing: '.06em',
                                    color: 'var(--tc-ink)',
                                  }}
                                >
                                  <span
                                    style={$css(
                                      `width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:${v.p?.dot ?? ''};color:${v.p?.dotFg ?? ''};font-size:11px`,
                                    )}
                                  >
                                    {$t(v.p?.n)}
                                  </span>
                                  {$t(v.p?.title)}
                                </span>{' '}
                                <span
                                  style={{ fontSize: '13px', lineHeight: '18px', color: 'var(--muted-foreground)' }}
                                >
                                  {$t(v.p?.sub)}
                                </span>{' '}
                              </button>{' '}
                            </>
                          ))}{' '}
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
                              flex: '0 1 200px',
                              minWidth: '160px',
                            }}
                          >
                            <select
                              data-slot="native-select"
                              aria-label="Filter"
                              value={$val(v.tb_pool?.f)}
                              onChange={v.tb_pool?.setF}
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
                              {$for(v, v.tb_pool?.opts, 'o', (v) => (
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
                              value={$val(v.tb_pool?.q)}
                              onChange={v.tb_pool?.setQ}
                              placeholder="Reward, giftset or method"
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
                          <span
                            style={{
                              order: '3',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                              fontVariantNumeric: 'tabular-nums',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {$t(v.tb_pool?.count)}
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
                          {' '}
                          <table data-slot="table" style={{ minWidth: '1080px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                {' '}
                                <th data-slot="table-head">{'Reward'}</th>
                                <th data-slot="table-head">{'Source giftset'}</th>
                                <th data-slot="table-head">{'Markets'}</th>
                                <th data-slot="table-head">{'Content'}</th>
                                <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                  {'Client cost'}
                                </th>
                                <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                  {'Base redemption price'}
                                </th>
                                <th data-slot="table-head">{'Pricing method'}</th>
                                <th data-slot="table-head">{'Setup'}</th>
                                <th data-slot="table-head">{'Availability'}</th>{' '}
                                {v.technical ? (
                                  <>
                                    <th data-slot="table-head">{'Distribution · budget · routes'}</th>
                                  </>
                                ) : null}{' '}
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.pool, 'r', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row" onClick={v.r?.open} style={{ cursor: 'pointer' }}>
                                    {' '}
                                    <td data-slot="table-cell">
                                      <div
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '10px',
                                          minWidth: '200px',
                                        }}
                                      >
                                        {v.r?.hasBn ? (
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
                                        {v.r?.noBn ? (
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
                                          <span style={{ fontWeight: '500' }}>{$t(v.r?.name)}</span>
                                          <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                            <>
                                              {$t(v.r?.typeLabel)}
                                              {' · face '}
                                              {$t(v.r?.face)}
                                            </>
                                          </span>
                                        </div>
                                      </div>
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                                    >
                                      {$t(v.r?.giftset)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span data-slot="badge" data-variant="outline">
                                        {$t(v.r?.markets)}
                                      </span>
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span
                                        data-slot="badge"
                                        data-variant="secondary"
                                        style={{
                                          background: 'var(--tc-soft)',
                                          color: 'var(--tc-ink)',
                                          whiteSpace: 'nowrap',
                                        }}
                                      >
                                        {$t(v.r?.content)}
                                      </span>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                      {$t(v.r?.cost)}
                                    </td>{' '}
                                    <td
                                      data-slot="table-cell"
                                      style={{ textAlign: 'right', whiteSpace: 'nowrap', fontWeight: '500' }}
                                    >
                                      {$t(v.r?.price)}
                                    </td>{' '}
                                    <td data-slot="table-cell">{$t(v.r?.method)}</td>{' '}
                                    <td data-slot="table-cell">
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexDirection: 'column',
                                          gap: '4px',
                                          minWidth: '110px',
                                        }}
                                      >
                                        <span
                                          data-slot="badge"
                                          style={$css(
                                            `align-self:flex-start;white-space:nowrap;background:${v.r?.stBg ?? ''};color:${v.r?.stFg ?? ''};border:1px solid ${v.r?.stBd ?? ''}`,
                                          )}
                                        >
                                          {$t(v.r?.status)}
                                        </span>
                                        <div style={{ height: '4px', borderRadius: '2px', background: 'var(--muted)' }}>
                                          <div
                                            style={$css(
                                              `height:4px;border-radius:2px;width:${v.r?.setupW ?? ''};background:var(--tc-600)`,
                                            )}
                                          />
                                        </div>
                                        <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>
                                          <>
                                            {'setup '}
                                            {$t(v.r?.setupW)}
                                          </>
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                      {$t(v.r?.avail)}
                                    </td>{' '}
                                    {v.technical ? (
                                      <>
                                        <td
                                          data-slot="table-cell"
                                          style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '11px',
                                            lineHeight: '16px',
                                            color: 'var(--muted-foreground)',
                                          }}
                                        >
                                          {$t(v.r?.tech)}
                                        </td>
                                      </>
                                    ) : null}{' '}
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>
                          {v.tb_pool?.pg?.show ? (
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
                                  {$t(v.tb_pool?.pg?.range)}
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
                                        onClick={v.tb_pool?.pg?.prev}
                                        disabled={v.tb_pool?.pg?.prevDis}
                                        aria-label="Go to previous page"
                                        style={$css(
                                          `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_pool?.pg?.prevOp ?? ''}`,
                                        )}
                                        className={$cx(undefined, P1)}
                                      >
                                        <Ext $c={DS.Icon} name="chevron-left" />
                                        <span>{'Previous'}</span>
                                      </button>
                                    </li>
                                    {$for(v, v.tb_pool?.pg?.items, 'it', (v) => (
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
                                        onClick={v.tb_pool?.pg?.next}
                                        disabled={v.tb_pool?.pg?.nextDis}
                                        aria-label="Go to next page"
                                        style={$css(
                                          `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_pool?.pg?.nextOp ?? ''}`,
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
                          {v.tb_pool?.empty ? (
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
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tSetup ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))',
                        gap: '16px',
                        alignItems: 'start',
                      }}
                    >
                      {' '}
                      <div data-slot="card" style={{ gap: '10px' }}>
                        {' '}
                        <div data-slot="card-header">
                          <div data-slot="card-title">{'Reward distributions'}</div>
                          <div data-slot="card-description">{'Pick a reward to configure.'}</div>
                        </div>{' '}
                        <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {' '}
                          {$for(v, v.setupList, 'd', (v) => (
                            <>
                              {' '}
                              <button
                                onClick={v.d?.pick}
                                style={$css(
                                  `display:flex;flex-direction:column;gap:6px;text-align:left;padding:10px 12px;border-radius:10px;cursor:pointer;border:1px solid ${v.d?.border ?? ''};background:${v.d?.bg ?? ''};color:var(--foreground)`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: '8px',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                  }}
                                >
                                  <span style={{ flex: '1', minWidth: '0' }}>{$t(v.d?.name)}</span>
                                  <span style={{ color: 'var(--tc-ink)' }}>{$t(v.d?.pct)}</span>
                                </span>{' '}
                                <div style={{ height: '4px', borderRadius: '2px', background: 'var(--muted)' }}>
                                  <div
                                    style={$css(
                                      `height:4px;border-radius:2px;width:${v.d?.pct ?? ''};background:var(--tc-600)`,
                                    )}
                                  />
                                </div>{' '}
                              </button>{' '}
                            </>
                          ))}{' '}
                        </div>{' '}
                      </div>{' '}
                      <div data-slot="card" style={{ gap: '16px' }}>
                        {' '}
                        <div data-slot="card-header">
                          <div data-slot="card-title">{$t(v.sd?.name)}</div>
                          <div data-slot="card-description">
                            <>
                              {$t(v.sd?.id)}
                              {' · granted by LoyalCore · valid '}
                              {$t(v.sd?.valid)}
                            </>
                          </div>{' '}
                          <div data-slot="card-action">
                            <span
                              data-slot="badge"
                              style={$css(
                                `background:${v.sd?.stBg ?? ''};color:${v.sd?.stFg ?? ''};border:1px solid ${v.sd?.stBd ?? ''}`,
                              )}
                            >
                              {$t(v.sd?.status)}
                            </span>
                          </div>
                        </div>{' '}
                        <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {' '}
                          {$for(v, v.setupSteps, 'st', (v) => (
                            <>
                              {' '}
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: '28px minmax(0,1fr) auto',
                                  gap: '12px',
                                  alignItems: 'center',
                                  padding: '12px 14px',
                                  borderRadius: '12px',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {' '}
                                <span
                                  style={$css(
                                    `width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;background:${v.st?.dot ?? ''};color:${v.st?.dotFg ?? ''}`,
                                  )}
                                >
                                  {$t(v.st?.mark)}
                                </span>{' '}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                  <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.st?.title)}</span>
                                  <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                    {$t(v.st?.note)}
                                  </span>
                                </div>{' '}
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: '6px',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    justifyContent: 'flex-end',
                                  }}
                                >
                                  {' '}
                                  {v.st?.hasSelect ? (
                                    <>
                                      <select
                                        data-slot="input"
                                        value={$val(v.st?.value)}
                                        onChange={v.st?.onSelect}
                                        style={{ height: '32px', minWidth: '200px' }}
                                      >
                                        {$for(v, v.st?.options, 'o', (v) => (
                                          <>
                                            <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                          </>
                                        ))}
                                      </select>
                                    </>
                                  ) : null}{' '}
                                  {v.st?.hasBtn ? (
                                    <>
                                      <button
                                        data-slot="button"
                                        data-variant="outline"
                                        data-size="sm"
                                        onClick={v.st?.run}
                                      >
                                        {$t(v.st?.cta)}
                                      </button>
                                    </>
                                  ) : null}{' '}
                                </div>{' '}
                              </div>{' '}
                            </>
                          ))}{' '}
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '10px',
                              alignItems: 'center',
                              justifyContent: 'flex-end',
                              paddingTop: '4px',
                            }}
                          >
                            {' '}
                            <span
                              style={{ fontSize: '13px', color: 'var(--muted-foreground)', flex: '1', minWidth: '0' }}
                            >
                              {$t(v.activateNote)}
                            </span>{' '}
                            <button
                              data-slot="button"
                              data-variant="default"
                              data-size="default"
                              disabled={v.cantActivate}
                              onClick={v.activate}
                              style={{ background: 'var(--tc-600)', color: '#fff' }}
                            >
                              {$t(v.activateLabel)}
                            </button>{' '}
                          </div>{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tCols ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      {' '}
                      <span style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>
                        <>
                          {$t(v.colCount)}
                          {' collections · the Main collection powers direct redemption without a campaign.'}
                        </>
                      </span>{' '}
                      <button
                        data-slot="button"
                        data-variant="default"
                        data-size="sm"
                        onClick={v.openNewCol}
                        style={{ background: 'var(--tc-600)', color: '#fff' }}
                      >
                        {'New collection'}
                      </button>{' '}
                    </div>{' '}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,230px),1fr))',
                        gap: '12px',
                      }}
                    >
                      {' '}
                      {$for(v, v.cols, 'c', (v) => (
                        <>
                          {' '}
                          <button
                            onClick={v.c?.pick}
                            style={$css(
                              `display:flex;flex-direction:column;gap:10px;text-align:left;padding:0;border-radius:14px;overflow:hidden;cursor:pointer;border:1px solid ${v.c?.border ?? ''};background:var(--glass-bg);-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);border:1px solid var(--glass-border);box-shadow:var(--glass-shadow);color:var(--foreground)`,
                            )}
                          >
                            {' '}
                            <div style={$css(`height:64px;position:relative;background:${v.c?.cover ?? ''}`)}>
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '12px',
                                  bottom: '10px',
                                  padding: '2px 8px',
                                  borderRadius: '999px',
                                  background: 'rgba(255,255,255,.9)',
                                  color: 'var(--tc-800)',
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '10px',
                                  letterSpacing: '.06em',
                                }}
                              >
                                {$t(v.c?.type)}
                              </span>
                            </div>{' '}
                            <div
                              style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '0 14px 14px' }}
                            >
                              {' '}
                              <span style={{ fontSize: '14px', fontWeight: '600' }}>{$t(v.c?.name)}</span>{' '}
                              <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                <>
                                  {$t(v.c?.count)}
                                  {' rewards · from '}
                                  {$t(v.c?.from)}
                                  {' · '}
                                  {$t(v.c?.status)}
                                </>
                              </span>{' '}
                            </div>{' '}
                          </button>{' '}
                        </>
                      ))}{' '}
                    </div>{' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{$t(v.curCol?.name)}</div>
                        <div data-slot="card-description">{$t(v.curCol?.desc)}</div>{' '}
                        <div data-slot="card-action">
                          <span data-slot="badge" data-variant="outline">
                            {$t(v.curCol?.type)}
                          </span>
                        </div>
                      </div>{' '}
                      <div data-slot="card-content">
                        {' '}
                        <div
                          data-slot="table-container"
                          style={{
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
                                <th data-slot="table-head">{'#'}</th>
                                <th data-slot="table-head">{'Reward'}</th>
                                <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                  {'Effective redemption value'}
                                </th>
                                <th data-slot="table-head">{'Availability'}</th>
                                <th data-slot="table-head">{'Eligibility'}</th>
                                <th data-slot="table-head">{'Order'}</th>
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.colItems, 'it', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row">
                                    {' '}
                                    <td data-slot="table-cell" style={{ color: 'var(--muted-foreground)' }}>
                                      {$t(v.it?.order)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontWeight: '500' }}>{$t(v.it?.name)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.it?.cat)}
                                        </span>
                                      </div>
                                    </td>{' '}
                                    <td data-slot="table-cell" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                      {$t(v.it?.price)}
                                    </td>{' '}
                                    <td data-slot="table-cell">
                                      <span
                                        data-slot="badge"
                                        style={$css(
                                          `background:${v.it?.avBg ?? ''};color:${v.it?.avFg ?? ''};border:1px solid ${v.it?.avBd ?? ''}`,
                                        )}
                                      >
                                        {$t(v.it?.avail)}
                                      </span>
                                    </td>{' '}
                                    <td data-slot="table-cell">{$t(v.it?.elig)}</td>{' '}
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', gap: '4px' }}>
                                        <button
                                          data-slot="button"
                                          data-variant="ghost"
                                          data-size="sm"
                                          onClick={v.it?.up}
                                          aria-label="Move up"
                                        >
                                          {'↑'}
                                        </button>
                                        <button
                                          data-slot="button"
                                          data-variant="ghost"
                                          data-size="sm"
                                          onClick={v.it?.down}
                                          aria-label="Move down"
                                        >
                                          {'↓'}
                                        </button>
                                      </div>
                                    </td>{' '}
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tPricing ? (
                  <>
                    {' '}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))',
                        gap: '16px',
                      }}
                    >
                      {' '}
                      {$for(v, v.policies, 'pp', (v) => (
                        <>
                          {' '}
                          <div data-slot="card" style={{ gap: '12px' }}>
                            {' '}
                            <div data-slot="card-header">
                              <div data-slot="card-title">{$t(v.pp?.name)}</div>
                              <div data-slot="card-description">
                                <>
                                  {$t(v.pp?.id)}
                                  {' · '}
                                  {$t(v.pp?.program)}
                                  {' · '}
                                  {$t(v.pp?.currency)}
                                </>
                              </div>
                              <div data-slot="card-action">
                                <span
                                  data-slot="badge"
                                  style={{ background: 'var(--tc-soft)', color: 'var(--tc-ink)' }}
                                >
                                  {$t(v.pp?.status)}
                                </span>
                              </div>
                            </div>{' '}
                            <div
                              data-slot="card-content"
                              style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '10px' }}
                            >
                              {' '}
                              {$for(v, v.pp?.facts, 'fa', (v) => (
                                <>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                    <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                      {$t(v.fa?.k)}
                                    </span>
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.fa?.v)}</span>
                                  </div>
                                </>
                              ))}{' '}
                            </div>{' '}
                          </div>{' '}
                        </>
                      ))}{' '}
                    </div>{' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Price calculator'}</div>
                        <div data-slot="card-description">
                          {"How a reward's client selling price becomes customer points under a policy."}
                        </div>
                      </div>{' '}
                      <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                          {' '}
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'Reward'}
                            <select
                              data-slot="input"
                              value={$val(v.calcRw)}
                              onChange={v.onCalcRw}
                              style={{ height: '34px', minWidth: '240px' }}
                            >
                              {$for(v, v.calcRewards, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                </>
                              ))}
                            </select>
                          </label>{' '}
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'Policy'}
                            <select
                              data-slot="input"
                              value={$val(v.calcPol)}
                              onChange={v.onCalcPol}
                              style={{ height: '34px', minWidth: '240px' }}
                            >
                              {$for(v, v.calcPolicies, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                </>
                              ))}
                            </select>
                          </label>{' '}
                        </div>{' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: '8px' }}>
                          {' '}
                          {$for(v, v.calcSteps, 'cs', (v) => (
                            <>
                              {' '}
                              <div
                                style={$css(
                                  `flex:1 1 150px;display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:12px;background:${v.cs?.bg ?? ''};color:${v.cs?.fg ?? ''}`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10px',
                                    letterSpacing: '.08em',
                                    opacity: '.8',
                                  }}
                                >
                                  {$t(v.cs?.k)}
                                </span>{' '}
                                <span style={{ fontSize: '18px', fontWeight: '600' }}>{$t(v.cs?.v)}</span>{' '}
                                <span style={{ fontSize: '12px', opacity: '.85' }}>{$t(v.cs?.note)}</span>{' '}
                              </div>{' '}
                            </>
                          ))}{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>{' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Redemption values by program'}</div>
                        <div data-slot="card-description">
                          {'Fixed values override the policy. Future versions start on their effective date.'}
                        </div>
                      </div>{' '}
                      <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {$for(v, v.progTabs, 'pg', (v) => (
                            <>
                              <button
                                data-slot="button"
                                data-variant={v.pg?.variant}
                                data-size="sm"
                                onClick={v.pg?.go}
                                style={$css(`background:${v.pg?.bg ?? ''};color:${v.pg?.fg ?? ''}`)}
                              >
                                {$t(v.pg?.label)}
                              </button>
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
                          {' '}
                          <table data-slot="table" style={{ minWidth: '680px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                <th data-slot="table-head">{'Reward'}</th>
                                <th data-slot="table-head">{'Pricing type'}</th>
                                <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                  {'Value'}
                                </th>
                                <th data-slot="table-head">{'Version'}</th>
                                <th data-slot="table-head">{'Status'}</th>
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.values, 'v', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row">
                                    <td data-slot="table-cell" style={{ fontWeight: '500' }}>
                                      {$t(v.v?.name)}
                                    </td>
                                    <td data-slot="table-cell">{$t(v.v?.type)}</td>
                                    <td data-slot="table-cell" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                      {$t(v.v?.value)}
                                    </td>
                                    <td data-slot="table-cell">
                                      <>
                                        {'v'}
                                        {$t(v.v?.version)}
                                      </>
                                    </td>
                                    <td data-slot="table-cell">
                                      <span
                                        data-slot="badge"
                                        style={$css(
                                          `background:${v.v?.stBg ?? ''};color:${v.v?.stFg ?? ''};border:1px solid ${v.v?.stBd ?? ''}`,
                                        )}
                                      >
                                        {$t(v.v?.status)}
                                      </span>
                                    </td>
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tPolicies ? (
                  <>
                    {' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Reward policies'}</div>
                        <div data-slot="card-description">
                          {'Configured here in reward context · evaluated and governed by Business Rules.'}
                        </div>
                        <div data-slot="card-action">
                          <a
                            data-slot="button"
                            data-variant="outline"
                            data-size="sm"
                            href="Archive/man-cu/quy-tac-kinh-doanh.dc.html?view=client"
                          >
                            {'Open Business Rules'}
                          </a>
                        </div>
                      </div>{' '}
                      <div data-slot="card-content">
                        {' '}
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
                              flex: '0 1 200px',
                              minWidth: '160px',
                            }}
                          >
                            <select
                              data-slot="native-select"
                              aria-label="Filter"
                              value={$val(v.tb_rp?.f)}
                              onChange={v.tb_rp?.setF}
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
                              {$for(v, v.tb_rp?.opts, 'o', (v) => (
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
                              value={$val(v.tb_rp?.q)}
                              onChange={v.tb_rp?.setQ}
                              placeholder="Policy name or ID"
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
                          <span
                            style={{
                              order: '3',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                              fontVariantNumeric: 'tabular-nums',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {$t(v.tb_rp?.count)}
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
                          {' '}
                          <table data-slot="table" style={{ minWidth: '860px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                <th data-slot="table-head">{'Distribution'}</th>
                                <th data-slot="table-head">{'Who is eligible'}</th>
                                <th data-slot="table-head">{'Limit'}</th>
                                <th data-slot="table-head">{'Channels'}</th>
                                <th data-slot="table-head">{'Decision'}</th>
                                <th data-slot="table-head">{'Status'}</th>
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.rpolicies, 'rp', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row">
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontWeight: '500' }}>{$t(v.rp?.name)}</span>
                                        <span
                                          style={{
                                            fontSize: '12px',
                                            color: 'var(--muted-foreground)',
                                            fontFamily: 'var(--font-mono)',
                                          }}
                                        >
                                          {$t(v.rp?.id)}
                                        </span>
                                      </div>
                                    </td>
                                    <td data-slot="table-cell">{$t(v.rp?.elig)}</td>
                                    <td data-slot="table-cell">{$t(v.rp?.limit)}</td>
                                    <td data-slot="table-cell">{$t(v.rp?.channels)}</td>
                                    <td
                                      data-slot="table-cell"
                                      style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                                    >
                                      {$t(v.rp?.decision)}
                                    </td>
                                    <td data-slot="table-cell">
                                      <span
                                        data-slot="badge"
                                        style={$css(
                                          `background:${v.rp?.stBg ?? ''};color:${v.rp?.stFg ?? ''};border:1px solid ${v.rp?.stBd ?? ''}`,
                                        )}
                                      >
                                        {$t(v.rp?.status)}
                                      </span>
                                    </td>
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>
                          {v.tb_rp?.pg?.show ? (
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
                                  {$t(v.tb_rp?.pg?.range)}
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
                                        onClick={v.tb_rp?.pg?.prev}
                                        disabled={v.tb_rp?.pg?.prevDis}
                                        aria-label="Go to previous page"
                                        style={$css(
                                          `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_rp?.pg?.prevOp ?? ''}`,
                                        )}
                                        className={$cx(undefined, P1)}
                                      >
                                        <Ext $c={DS.Icon} name="chevron-left" />
                                        <span>{'Previous'}</span>
                                      </button>
                                    </li>
                                    {$for(v, v.tb_rp?.pg?.items, 'it', (v) => (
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
                                        onClick={v.tb_rp?.pg?.next}
                                        disabled={v.tb_rp?.pg?.nextDis}
                                        aria-label="Go to next page"
                                        style={$css(
                                          `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_rp?.pg?.nextOp ?? ''}`,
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
                          {v.tb_rp?.empty ? (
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
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tRedeem ? (
                  <>
                    {' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Redeem end-to-end'}</div>
                        <div data-slot="card-description">
                          {'Every redemption runs these five stages. Run a test to see where a reward would stop.'}
                        </div>
                      </div>{' '}
                      <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {' '}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
                          {' '}
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'Customer'}
                            <select
                              data-slot="input"
                              value={$val(v.tCust)}
                              onChange={v.onTCust}
                              style={{ height: '34px', minWidth: '220px' }}
                            >
                              <option value="UB-C001">{'UB-C001 · Priority · 48,200 pts'}</option>
                              <option value="UB-C004">{'UB-C004 · Inspire · 12,900 pts'}</option>
                              <option value="UB-C005">{'UB-C005 · Mass · 1,800 pts'}</option>
                            </select>
                          </label>{' '}
                          <label
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                            }}
                          >
                            {'Reward'}
                            <select
                              data-slot="input"
                              value={$val(v.tRw)}
                              onChange={v.onTRw}
                              style={{ height: '34px', minWidth: '240px' }}
                            >
                              {$for(v, v.calcRewards, 'o', (v) => (
                                <>
                                  <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                </>
                              ))}
                            </select>
                          </label>{' '}
                          <button
                            data-slot="button"
                            data-variant="default"
                            data-size="default"
                            onClick={v.runTest}
                            style={{ background: 'var(--tc-600)', color: '#fff' }}
                          >
                            {'Run test redemption'}
                          </button>{' '}
                        </div>{' '}
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,170px),1fr))',
                            gap: '10px',
                          }}
                        >
                          {' '}
                          {$for(v, v.stages, 'sg', (v) => (
                            <>
                              {' '}
                              <div
                                style={$css(
                                  `display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:12px;border:1px solid ${v.sg?.border ?? ''};background:${v.sg?.bg ?? ''}`,
                                )}
                              >
                                {' '}
                                <span
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    letterSpacing: '.06em',
                                    color: 'var(--tc-ink)',
                                  }}
                                >
                                  <span
                                    style={$css(
                                      `width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:${v.sg?.dot ?? ''};color:${v.sg?.dotFg ?? ''}`,
                                    )}
                                  >
                                    {$t(v.sg?.mark)}
                                  </span>
                                  {$t(v.sg?.name)}
                                </span>{' '}
                                <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                  <>
                                    {'Owner · '}
                                    {$t(v.sg?.owner)}
                                  </>
                                </span>{' '}
                                <span style={{ fontSize: '13px', lineHeight: '18px' }}>{$t(v.sg?.result)}</span>{' '}
                              </div>{' '}
                            </>
                          ))}{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tTrace ? (
                  <>
                    {' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Operations / Trace'}</div>
                        <div data-slot="card-description">
                          {'Techcombank redemptions with their fulfillment state. Open one to see every attempt.'}
                        </div>
                      </div>{' '}
                      <div data-slot="card-content">
                        {' '}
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
                              flex: '0 1 200px',
                              minWidth: '160px',
                            }}
                          >
                            <select
                              data-slot="native-select"
                              aria-label="Filter"
                              value={$val(v.tb_tr?.f)}
                              onChange={v.tb_tr?.setF}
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
                              {$for(v, v.tb_tr?.opts, 'o', (v) => (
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
                              value={$val(v.tb_tr?.q)}
                              onChange={v.tb_tr?.setQ}
                              placeholder="Redemption, customer or reward"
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
                          <span
                            style={{
                              order: '3',
                              fontSize: '13px',
                              color: 'var(--muted-foreground)',
                              fontVariantNumeric: 'tabular-nums',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {$t(v.tb_tr?.count)}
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
                          {' '}
                          <table data-slot="table" style={{ minWidth: '820px' }}>
                            {' '}
                            <thead data-slot="table-header">
                              <tr data-slot="table-row">
                                <th data-slot="table-head">{'Redemption'}</th>
                                <th data-slot="table-head">{'Customer'}</th>
                                <th data-slot="table-head">{'Reward · collection'}</th>
                                <th data-slot="table-head" style={{ textAlign: 'right' }}>
                                  {'Price'}
                                </th>
                                <th data-slot="table-head">{'Fulfillment'}</th>
                                <th data-slot="table-head">{'At'}</th>
                              </tr>
                            </thead>{' '}
                            <tbody data-slot="table-body">
                              {' '}
                              {$for(v, v.trace, 'tr', (v) => (
                                <>
                                  {' '}
                                  <tr data-slot="table-row" onClick={v.tr?.open} style={{ cursor: 'pointer' }}>
                                    <td
                                      data-slot="table-cell"
                                      style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                                    >
                                      {$t(v.tr?.id)}
                                    </td>
                                    <td data-slot="table-cell">{$t(v.tr?.cust)}</td>
                                    <td data-slot="table-cell">
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                        <span style={{ fontWeight: '500' }}>{$t(v.tr?.reward)}</span>
                                        <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                                          {$t(v.tr?.col)}
                                        </span>
                                      </div>
                                    </td>
                                    <td data-slot="table-cell" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                      {$t(v.tr?.price)}
                                    </td>
                                    <td data-slot="table-cell">
                                      <span
                                        data-slot="badge"
                                        style={$css(
                                          `background:${v.tr?.stBg ?? ''};color:${v.tr?.stFg ?? ''};border:1px solid ${v.tr?.stBd ?? ''}`,
                                        )}
                                      >
                                        {$t(v.tr?.state)}
                                      </span>
                                    </td>
                                    <td data-slot="table-cell" style={{ whiteSpace: 'nowrap' }}>
                                      {$t(v.tr?.at)}
                                    </td>
                                  </tr>{' '}
                                </>
                              ))}{' '}
                            </tbody>{' '}
                          </table>
                          {v.tb_tr?.pg?.show ? (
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
                                  {$t(v.tb_tr?.pg?.range)}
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
                                        onClick={v.tb_tr?.pg?.prev}
                                        disabled={v.tb_tr?.pg?.prevDis}
                                        aria-label="Go to previous page"
                                        style={$css(
                                          `height:36px;padding:0 10px 0 8px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_tr?.pg?.prevOp ?? ''}`,
                                        )}
                                        className={$cx(undefined, P1)}
                                      >
                                        <Ext $c={DS.Icon} name="chevron-left" />
                                        <span>{'Previous'}</span>
                                      </button>
                                    </li>
                                    {$for(v, v.tb_tr?.pg?.items, 'it', (v) => (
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
                                        onClick={v.tb_tr?.pg?.next}
                                        disabled={v.tb_tr?.pg?.nextDis}
                                        aria-label="Go to next page"
                                        style={$css(
                                          `height:36px;padding:0 8px 0 10px;display:inline-flex;align-items:center;gap:4px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--foreground);font:inherit;font-size:14px;font-weight:500;cursor:pointer;opacity:${v.tb_tr?.pg?.nextOp ?? ''}`,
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
                          {v.tb_tr?.empty ? (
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
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.tApprovals ? (
                  <>
                    {' '}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {' '}
                      {$for(v, v.approvals, 'ap', (v) => (
                        <>
                          {' '}
                          <div data-slot="card" style={{ gap: '12px' }}>
                            {' '}
                            <div data-slot="card-header">
                              <div data-slot="card-title">{$t(v.ap?.summary)}</div>
                              <div data-slot="card-description">
                                <>
                                  {$t(v.ap?.id)}
                                  {' · '}
                                  {$t(v.ap?.kind)}
                                  {' · requested by '}
                                  {$t(v.ap?.by)}
                                  {' · '}
                                  {$t(v.ap?.at)}
                                </>
                              </div>
                              <div data-slot="card-action">
                                <span
                                  data-slot="badge"
                                  style={$css(
                                    `background:${v.ap?.stBg ?? ''};color:${v.ap?.stFg ?? ''};border:1px solid ${v.ap?.stBd ?? ''}`,
                                  )}
                                >
                                  {$t(v.ap?.status)}
                                </span>
                              </div>
                            </div>{' '}
                            <div
                              data-slot="card-content"
                              style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}
                            >
                              {' '}
                              <div
                                style={{
                                  flex: '1 1 200px',
                                  padding: '10px 12px',
                                  borderRadius: '10px',
                                  background: 'var(--muted)',
                                }}
                              >
                                <span
                                  style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--muted-foreground)',
                                  }}
                                >
                                  {'BEFORE'}
                                </span>
                                <span style={{ fontSize: '14px' }}>{$t(v.ap?.before)}</span>
                              </div>{' '}
                              <span style={{ color: 'var(--tc-ink)', fontSize: '18px' }}>{'→'}</span>{' '}
                              <div
                                style={{
                                  flex: '1 1 200px',
                                  padding: '10px 12px',
                                  borderRadius: '10px',
                                  background: 'var(--tc-soft)',
                                }}
                              >
                                <span
                                  style={{
                                    display: 'block',
                                    fontSize: '11px',
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--tc-ink)',
                                  }}
                                >
                                  {'AFTER'}
                                </span>
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.ap?.after)}</span>
                              </div>{' '}
                              {v.ap?.pending ? (
                                <>
                                  {' '}
                                  <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                      data-slot="button"
                                      data-variant="outline"
                                      data-size="sm"
                                      onClick={v.ap?.reject}
                                    >
                                      {'Reject'}
                                    </button>
                                    <button
                                      data-slot="button"
                                      data-variant="default"
                                      data-size="sm"
                                      onClick={v.ap?.approve}
                                      style={{ background: 'var(--tc-600)', color: '#fff' }}
                                    >
                                      {'Approve'}
                                    </button>
                                  </div>{' '}
                                </>
                              ) : null}{' '}
                            </div>{' '}
                          </div>{' '}
                        </>
                      ))}{' '}
                    </div>
                  </>
                ) : null}
                {v.tEvents ? (
                  <>
                    {' '}
                    <div data-slot="card" style={{ gap: '14px' }}>
                      {' '}
                      <div data-slot="card-header">
                        <div data-slot="card-title">{'Events'}</div>
                        <div data-slot="card-description">
                          {'Everything that changed rewards for Techcombank, newest first.'}
                        </div>
                      </div>{' '}
                      <div data-slot="card-content" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                        {' '}
                        {$for(v, v.events, 'ev', (v) => (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '120px 14px minmax(0,1fr)',
                                gap: '12px',
                                alignItems: 'start',
                                padding: '10px 0',
                              }}
                            >
                              {' '}
                              <span
                                style={{
                                  fontSize: '12px',
                                  color: 'var(--muted-foreground)',
                                  fontFamily: 'var(--font-mono)',
                                }}
                              >
                                {$t(v.ev?.at)}
                              </span>{' '}
                              <span
                                style={{
                                  width: '10px',
                                  height: '10px',
                                  marginTop: '4px',
                                  borderRadius: '50%',
                                  background: 'var(--tc-600)',
                                  boxShadow: '0 0 0 4px var(--tc-soft)',
                                }}
                              />{' '}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>{$t(v.ev?.type)}</span>
                                <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                                  {$t(v.ev?.detail)}
                                </span>
                                <span
                                  style={{ fontSize: '12px', color: 'var(--tc-ink)', fontFamily: 'var(--font-mono)' }}
                                >
                                  {$t(v.ev?.ref)}
                                </span>
                              </div>{' '}
                            </div>{' '}
                          </>
                        ))}{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.sheetOpen ? (
                  <>
                    {' '}
                    <div data-slot="sheet-overlay" data-state="open" onClick={v.closeSheet} />{' '}
                    <div
                      data-slot="sheet-content"
                      data-side="right"
                      data-state="open"
                      style={{ width: 'min(520px,100vw)', maxWidth: 'none', overflowY: 'auto', gap: '16px' }}
                    >
                      {' '}
                      <div data-slot="sheet-header">
                        <div data-slot="sheet-title">{$t(v.sh?.title)}</div>
                        <div data-slot="sheet-description">{$t(v.sh?.sub)}</div>
                      </div>{' '}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '0 16px 16px' }}>
                        {' '}
                        {$for(v, v.sh?.groups, 'g', (v) => (
                          <>
                            {' '}
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                padding: '12px 14px',
                                borderRadius: '12px',
                                border: '1px solid var(--border)',
                              }}
                            >
                              {' '}
                              <span
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11px',
                                  letterSpacing: '.08em',
                                  color: 'var(--tc-ink)',
                                }}
                              >
                                {$t(v.g?.title)}
                              </span>{' '}
                              {$for(v, v.g?.rows, 'kv', (v) => (
                                <>
                                  <div
                                    style={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      gap: '12px',
                                      fontSize: '13px',
                                    }}
                                  >
                                    <span style={{ color: 'var(--muted-foreground)' }}>{$t(v.kv?.k)}</span>
                                    <span style={{ textAlign: 'right', fontWeight: '500' }}>{$t(v.kv?.v)}</span>
                                  </div>
                                </>
                              ))}{' '}
                            </div>{' '}
                          </>
                        ))}{' '}
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          {' '}
                          {v.sh?.hasAct ? (
                            <>
                              <button
                                data-slot="button"
                                data-variant="default"
                                data-size="sm"
                                onClick={v.sh?.act}
                                style={{ background: 'var(--tc-600)', color: '#fff' }}
                              >
                                {$t(v.sh?.actLabel)}
                              </button>
                            </>
                          ) : null}{' '}
                          <button data-slot="button" data-variant="outline" data-size="sm" onClick={v.closeSheet}>
                            {'Close'}
                          </button>{' '}
                        </div>{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
                {v.dlgOpen ? (
                  <>
                    {' '}
                    <div data-slot="dialog-overlay" data-state="open" onClick={v.closeDlg} />{' '}
                    <div
                      data-slot="dialog-content"
                      data-state="open"
                      style={{ maxWidth: 'min(560px,calc(100vw - 32px))', gap: '16px' }}
                    >
                      {' '}
                      <div data-slot="dialog-header">
                        <div data-slot="dialog-title">{$t(v.dlg?.title)}</div>
                        <div data-slot="dialog-description">{$t(v.dlg?.desc)}</div>
                      </div>{' '}
                      {v.dlg?.isHow ? (
                        <>
                          {' '}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {' '}
                            {$for(v, v.pipeline, 'p', (v) => (
                              <>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'baseline', fontSize: '13px' }}>
                                  <span
                                    style={{
                                      flex: 'none',
                                      width: '20px',
                                      height: '20px',
                                      borderRadius: '50%',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: 'var(--tc-soft)',
                                      color: 'var(--tc-ink)',
                                      fontSize: '11px',
                                    }}
                                  >
                                    {$t(v.p?.n)}
                                  </span>
                                  <span style={{ flex: '1', minWidth: '0' }}>
                                    <b>{$t(v.p?.title)}</b>
                                    <>
                                      {' — '}
                                      {$t(v.p?.how)}
                                    </>
                                  </span>
                                </div>
                              </>
                            ))}{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      {v.dlg?.isApply ? (
                        <>
                          {' '}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {' '}
                            <label
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                fontSize: '13px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {'Policy'}
                              <select
                                data-slot="input"
                                value={$val(v.calcPol)}
                                onChange={v.onCalcPol}
                                style={{ height: '34px' }}
                              >
                                {$for(v, v.calcPolicies, 'o', (v) => (
                                  <>
                                    <option value={$val(v.o?.v)}>{$t(v.o?.l)}</option>
                                  </>
                                ))}
                              </select>
                            </label>{' '}
                            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                              {
                                'Applies to rewards priced by policy or not yet priced. Fixed and free prices stay unchanged.'
                              }
                            </span>{' '}
                            {$for(v, v.applyPreview, 'ar', (v) => (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    gap: '12px',
                                    padding: '8px 10px',
                                    borderRadius: '8px',
                                    background: 'var(--muted)',
                                    fontSize: '13px',
                                  }}
                                >
                                  <span style={{ flex: '1', minWidth: '0' }}>{$t(v.ar?.name)}</span>
                                  <span style={{ color: 'var(--muted-foreground)' }}>{$t(v.ar?.from)}</span>
                                  <span>{'→'}</span>
                                  <span style={{ fontWeight: '600', color: 'var(--tc-ink)' }}>{$t(v.ar?.to)}</span>
                                </div>
                              </>
                            ))}{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      {v.dlg?.isNewCol ? (
                        <>
                          {' '}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {' '}
                            <label
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                fontSize: '13px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {'Collection name'}
                              <input
                                data-slot="input"
                                value={$val(v.ncName)}
                                onChange={v.onNcName}
                                placeholder="e.g. Tet gifts for Priority"
                                aria-invalid={v.ncErr}
                              />
                            </label>{' '}
                            {v.ncErr ? (
                              <>
                                <span style={{ fontSize: '13px', color: 'var(--destructive)' }}>
                                  {'Enter a collection name!'}
                                </span>
                              </>
                            ) : null}{' '}
                            <label
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '6px',
                                fontSize: '13px',
                                color: 'var(--muted-foreground)',
                              }}
                            >
                              {'Type'}
                              <select
                                data-slot="input"
                                value={$val(v.ncType)}
                                onChange={v.onNcType}
                                style={{ height: '34px' }}
                              >
                                <option value="CUSTOM">{'Custom'}</option>
                                <option value="CATEGORY">{'Category'}</option>
                                <option value="FEATURED">{'Featured'}</option>
                              </select>
                            </label>{' '}
                            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
                              {
                                'The collection is created as a draft and goes to the Techcombank checker before customers see it.'
                              }
                            </span>{' '}
                          </div>{' '}
                        </>
                      ) : null}{' '}
                      <div
                        data-slot="dialog-footer"
                        style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}
                      >
                        {' '}
                        <button data-slot="button" data-variant="outline" data-size="default" onClick={v.closeDlg}>
                          {'Cancel'}
                        </button>{' '}
                        {v.dlg?.hasOk ? (
                          <>
                            <button
                              data-slot="button"
                              data-variant="default"
                              data-size="default"
                              onClick={v.dlg?.ok}
                              style={{ background: 'var(--tc-600)', color: '#fff' }}
                            >
                              {$t(v.dlg?.okLabel)}
                            </button>
                          </>
                        ) : null}{' '}
                      </div>{' '}
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
          </div>,
        ]}
      </Ext>
    </>
  );
}
