/* @ds-bundle: {"format":4,"namespace":"LivvySLibraryDesignSystem_f4ed57","components":[{"name":"ArticleCard","sourcePath":"components/books/ArticleCard.jsx"},{"name":"BookSpine","sourcePath":"components/books/BookSpine.jsx"},{"name":"PullQuote","sourcePath":"components/books/PullQuote.jsx"},{"name":"StarRating","sourcePath":"components/books/StarRating.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Sticker","sourcePath":"components/core/Sticker.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Hotspot","sourcePath":"components/navigation/Hotspot.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/books/ArticleCard.jsx":"b5bf0e379573","components/books/BookSpine.jsx":"66fbbedbc0a3","components/books/PullQuote.jsx":"35d3e3779f4a","components/books/StarRating.jsx":"7d02ce1c2b0e","components/core/Button.jsx":"2935edac62d3","components/core/Icon.jsx":"07a329ac66ee","components/core/IconButton.jsx":"2521121ec29d","components/core/Sticker.jsx":"d3fa0d6aecf9","components/core/Tag.jsx":"61f56fa992e3","components/forms/Checkbox.jsx":"ef9b5aa28a8e","components/forms/Input.jsx":"374be96b4f86","components/navigation/Hotspot.jsx":"db1042629a20","components/navigation/SiteHeader.jsx":"d5abb4b786b0","components/navigation/Tabs.jsx":"1aab2e9787d1","ui_kits/blog/AboutPage.jsx":"6f004950b04f","ui_kits/blog/FavouritesPage.jsx":"7decf681c6c8","ui_kits/blog/Landing.jsx":"591bc6c0b9e2","ui_kits/blog/ListingPage.jsx":"45144275863c","ui_kits/blog/ReviewPage.jsx":"c40eb6b4d965","ui_kits/blog/Shell.jsx":"7e3bcc06116b","ui_kits/blog/data.js":"3ea1aa34b3b1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LivvySLibraryDesignSystem_f4ed57 = window.LivvySLibraryDesignSystem_f4ed57 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/books/BookSpine.jsx
try { (() => {
const C = {
  apricot: 'var(--apricot-300)',
  coral: 'var(--coral-500)',
  salmon: 'var(--salmon-400)',
  pink: 'var(--bubblegum-400)',
  violet: 'var(--violet-200)',
  sky: 'var(--sky-400)',
  sunflower: 'var(--sunflower-200)',
  lagoon: 'var(--lagoon-500)'
};
function BookSpine({
  title,
  author,
  color = 'coral',
  orientation = 'horizontal',
  length = 320,
  thickness = 64,
  tilt = 0,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  const vert = orientation === 'vertical';
  const aFs = Math.min(22, thickness * 0.34);
  const avail = length - 32 - (author ? author.length * aFs * 0.42 + 12 : 0);
  const tFs = Math.max(11, Math.min(26, thickness * (vert ? 0.34 : 0.38), avail / ((title || '').length * 0.72)));
  const base = {
    background: C[color] || color,
    backgroundImage: 'repeating-linear-gradient(' + (vert ? '0deg' : '90deg') + ',rgba(255,255,255,.14) 0 3px,transparent 3px 7px)',
    border: '2px solid var(--ink-900)',
    borderRadius: 4,
    boxShadow: 'inset 0 0 0 4px rgba(255,255,255,.22),' + (h ? 'var(--shadow-sticker-lift)' : 'var(--shadow-sticker)'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: vert ? '16px 0' : '0 16px',
    width: vert ? thickness : length,
    height: vert ? length : thickness,
    writingMode: vert ? 'vertical-rl' : 'horizontal-tb',
    cursor: onClick ? 'pointer' : 'default',
    transform: 'rotate(' + tilt + 'deg) ' + (h && onClick ? vert ? 'translateY(-10px)' : 'translateX(8px)' : ''),
    transition: 'transform var(--dur-base) var(--ease-bounce),box-shadow var(--dur-base)',
    boxSizing: 'border-box',
    color: 'var(--ink-900)',
    ...style
  };
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    role: onClick ? 'link' : undefined,
    style: base
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontWeight: 800,
      fontSize: tFs,
      textTransform: 'uppercase',
      letterSpacing: '.03em',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      minWidth: 0,
      minHeight: 0
    }
  }, title), author && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontWeight: 700,
      fontSize: aFs,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      flex: 'none'
    }
  }, author));
}
Object.assign(__ds_scope, { BookSpine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/books/BookSpine.jsx", error: String((e && e.message) || e) }); }

// components/books/PullQuote.jsx
try { (() => {
const C = {
  pink: 'var(--bubblegum-400)',
  sunflower: 'var(--sunflower-500)',
  sky: 'var(--sky-400)',
  butter: 'var(--butter-300)'
};
function PullQuote({
  children,
  cite,
  color = 'pink',
  tilt = -1.5
}) {
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 'var(--space-6) 0',
      padding: '28px 32px',
      background: C[color] || color,
      border: 'var(--border-thick) solid var(--ink-900)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-hard)',
      transform: 'rotate(' + tilt + 'deg)',
      color: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 800,
      fontSize: 30,
      lineHeight: 1.15,
      textWrap: 'balance'
    }
  }, "\u201C", children, "\u201D"), cite && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: 12,
      fontFamily: 'var(--font-hand)',
      fontWeight: 700,
      fontSize: 24
    }
  }, "\u2014 ", cite));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/books/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CDN = 'https://unpkg.com/lucide-static@0.469.0/icons/';
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = 'url(' + CDN + name + '.svg)';
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: url + ' center/contain no-repeat',
      mask: url + ' center/contain no-repeat',
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/books/StarRating.jsx
try { (() => {
function StarRating({
  value = 0,
  max = 5,
  size = 20,
  showNote
}) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    const full = value >= i,
      half = !full && value >= i - 0.5;
    stars.push(/*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-block'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "star",
      size: size,
      color: "var(--ink-300)",
      style: {
        position: 'absolute',
        inset: 0
      }
    }), (full || half) && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        inset: 0,
        width: half ? size / 2 : size,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "star",
      size: size,
      color: "var(--sunflower-500)",
      style: {
        filter: 'drop-shadow(0 0 0 var(--ink-900))'
      }
    }))));
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 2
    },
    "aria-label": value + ' out of ' + max + ' stars'
  }, stars), showNote && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-hand)',
      fontWeight: 700,
      fontSize: size * 1.2,
      color: 'var(--raspberry-500)',
      lineHeight: 1
    }
  }, showNote));
}
Object.assign(__ds_scope, { StarRating });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/books/StarRating.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const V = {
  primary: {
    background: 'var(--sunflower-500)',
    color: 'var(--ink-900)'
  },
  pink: {
    background: 'var(--bubblegum-400)',
    color: 'var(--ink-900)'
  },
  violet: {
    background: 'var(--violet-500)',
    color: 'var(--white)'
  },
  paper: {
    background: 'var(--paper-50)',
    color: 'var(--ink-900)'
  },
  ghost: {
    background: 'transparent',
    color: 'inherit',
    borderColor: 'currentColor',
    boxShadow: 'none'
  }
};
const S = {
  sm: {
    padding: '7px 14px',
    fontSize: 14
  },
  md: {
    padding: '11px 20px',
    fontSize: 16
  },
  lg: {
    padding: '15px 28px',
    fontSize: 19
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled,
  children,
  style,
  onClick,
  href,
  ...rest
}) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  const v = V[variant] || V.primary;
  const st = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: 'var(--font-ui)',
    fontWeight: 700,
    lineHeight: 1,
    border: 'var(--border-thick) solid var(--ink-900)',
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    opacity: disabled ? .45 : 1,
    boxShadow: variant === 'ghost' ? 'none' : p ? '0 0 0 var(--ink-900)' : h ? '5px 5px 0 var(--ink-900)' : 'var(--shadow-hard)',
    transform: disabled ? 'none' : p ? 'translate(3px,3px)' : h ? 'translate(-1px,-1px) rotate(-1.5deg)' : 'none',
    transition: 'transform var(--dur-fast) var(--ease-bounce),box-shadow var(--dur-fast) var(--ease-soft)',
    ...S[size],
    ...v,
    ...style
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: disabled,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false),
    style: st
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'lg' ? 20 : 17
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: size === 'lg' ? 20 : 17
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const C = {
  sunflower: 'var(--sunflower-500)',
  pink: 'var(--bubblegum-400)',
  violet: 'var(--violet-500)',
  paper: 'var(--paper-50)',
  teal: 'var(--teal-500)'
};
function IconButton({
  icon,
  label,
  color = 'paper',
  size = 44,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  const dark = color === 'violet' || color === 'teal';
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    title: label,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: size,
      height: size,
      display: 'inline-grid',
      placeItems: 'center',
      borderRadius: '50%',
      border: 'var(--border-thick) solid var(--ink-900)',
      background: C[color] || color,
      color: dark ? 'var(--white)' : 'var(--ink-900)',
      boxShadow: h ? '4px 4px 0 var(--ink-900)' : 'var(--shadow-hard-sm)',
      transform: h ? 'rotate(-10deg) scale(1.06)' : 'none',
      transition: 'transform var(--dur-fast) var(--ease-bounce),box-shadow var(--dur-fast)',
      cursor: 'pointer',
      padding: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.45)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Sticker.jsx
try { (() => {
const C = {
  sunflower: ['var(--sunflower-500)', 'var(--ink-900)'],
  pink: ['var(--bubblegum-400)', 'var(--raspberry-700)'],
  violet: ['var(--violet-500)', 'var(--white)'],
  coral: ['var(--coral-500)', 'var(--white)'],
  butter: ['var(--butter-300)', 'var(--raspberry-500)'],
  sky: ['var(--sky-400)', 'var(--ink-900)']
};
function Sticker({
  color = 'sunflower',
  shape = 'circle',
  tilt = -6,
  size = 120,
  children,
  style
}) {
  const [bg, fg] = C[color] || C.sunflower;
  const r = shape === 'circle' ? '50%' : shape === 'blob' ? 'var(--radius-blob)' : 'var(--radius-md)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: shape === 'label' ? 'auto' : size,
      padding: shape === 'label' ? '10px 16px' : 12,
      display: 'inline-grid',
      placeItems: 'center',
      textAlign: 'center',
      background: bg,
      color: fg,
      borderRadius: r,
      border: '5px solid var(--white)',
      boxShadow: 'var(--shadow-sticker)',
      transform: 'rotate(' + tilt + 'deg)',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 900,
      fontSize: Math.round(size * 0.17),
      lineHeight: 1,
      boxSizing: 'border-box',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Sticker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Sticker.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
const C = {
  sunflower: ['var(--sunflower-500)', 'var(--ink-900)'],
  pink: ['var(--bubblegum-400)', 'var(--ink-900)'],
  violet: ['var(--violet-500)', 'var(--white)'],
  coral: ['var(--coral-500)', 'var(--white)'],
  sky: ['var(--sky-400)', 'var(--ink-900)'],
  butter: ['var(--butter-300)', 'var(--ink-900)'],
  teal: ['var(--teal-500)', 'var(--white)'],
  paper: ['var(--paper-50)', 'var(--ink-900)']
};
function Tag({
  color = 'butter',
  tilt = 0,
  children,
  onClick,
  active,
  style
}) {
  const [bg, fg] = C[color] || C.butter;
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '5px 12px 6px',
      fontFamily: 'var(--font-ui)',
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: '.02em',
      background: bg,
      color: fg,
      border: '2px solid var(--ink-900)',
      borderRadius: 'var(--radius-pill)',
      transform: 'rotate(' + tilt + 'deg)',
      boxShadow: active ? 'var(--shadow-hard-sm)' : 'none',
      cursor: onClick ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/books/ArticleCard.jsx
try { (() => {
function ArticleCard({
  title,
  excerpt,
  date,
  readTime,
  category,
  categoryColor = 'butter',
  rating,
  image,
  tilt = 0,
  onClick
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: 'var(--surface-card)',
      border: 'var(--border-thick) solid var(--ink-900)',
      borderRadius: 'var(--radius-sm)',
      padding: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      cursor: onClick ? 'pointer' : 'default',
      boxShadow: h ? '7px 7px 0 var(--ink-900)' : 'var(--shadow-hard)',
      transform: h ? 'rotate(0deg) translate(-2px,-3px)' : 'rotate(' + tilt + 'deg)',
      transition: 'transform var(--dur-base) var(--ease-bounce),box-shadow var(--dur-base)',
      color: 'var(--ink-900)'
    }
  }, image && /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/3',
      borderRadius: 'var(--radius-xs)',
      border: '2px solid var(--ink-900)',
      background: 'var(--paper-200) center/cover no-repeat',
      backgroundImage: 'url(' + image + ')'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, category && /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    color: categoryColor,
    tilt: -2
  }, category), rating != null && /*#__PURE__*/React.createElement(__ds_scope.StarRating, {
    value: rating,
    size: 16
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 800,
      fontSize: 26,
      lineHeight: 1.08,
      textWrap: 'balance'
    }
  }, title), excerpt && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-serif)',
      fontSize: 16,
      lineHeight: 1.55,
      color: 'var(--ink-700)',
      textWrap: 'pretty'
    }
  }, excerpt), (date || readTime) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--ink-500)'
    }
  }, [date, readTime].filter(Boolean).join(' · ')));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/books/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange,
  color = 'sunflower'
}) {
  const bg = {
    sunflower: 'var(--sunflower-500)',
    pink: 'var(--bubblegum-400)',
    violet: 'var(--violet-500)'
  }[color];
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      fontFamily: 'var(--font-ui)',
      fontWeight: 600,
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 24,
      height: 24,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      borderRadius: 6,
      border: 'var(--border-thick) solid var(--ink-900)',
      background: checked ? bg : 'var(--paper-50)',
      transform: checked ? 'rotate(-6deg)' : 'none',
      transition: 'transform var(--dur-fast) var(--ease-bounce)',
      color: color === 'violet' ? 'var(--white)' : 'var(--ink-900)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 16
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  value,
  onChange,
  icon,
  type = 'text',
  hint,
  error,
  style
}) {
  const [f, setF] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-ui)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: 'inherit'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '0 14px',
      height: 48,
      background: 'var(--paper-50)',
      border: 'var(--border-thick) solid ' + (error ? 'var(--danger)' : 'var(--ink-900)'),
      borderRadius: 'var(--radius-md)',
      boxShadow: f ? '0 0 0 4px var(--violet-200)' : 'var(--shadow-hard-sm)',
      transition: 'box-shadow var(--dur-fast)',
      color: 'var(--ink-900)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--ink-500)"
  }), /*#__PURE__*/React.createElement("input", {
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: 'transparent',
      font: '500 16px var(--font-ui)',
      color: 'var(--ink-900)'
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: error ? 'var(--danger)' : 'var(--ink-500)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Hotspot.jsx
try { (() => {
function Hotspot({
  x,
  y,
  w,
  h,
  label,
  onClick,
  href,
  shape = 'rect',
  tilt = 0
}) {
  const [on, setOn] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    target: href ? '_blank' : undefined,
    rel: "noreferrer",
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: () => setOn(true),
    onMouseLeave: () => setOn(false),
    onFocus: () => setOn(true),
    onBlur: () => setOn(false),
    style: {
      position: 'absolute',
      left: x + '%',
      top: y + '%',
      width: w + '%',
      height: h + '%',
      padding: 0,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      borderRadius: shape === 'circle' ? '50%' : '12px',
      outline: on ? '3px dashed var(--white)' : 'none',
      outlineOffset: 4,
      transform: on ? 'scale(1.04) rotate(' + tilt + 'deg)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-bounce)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      bottom: '100%',
      transform: 'translate(-50%,' + (on ? '-10px' : '0') + ') rotate(-3deg)',
      opacity: on ? 1 : 0,
      pointerEvents: 'none',
      transition: 'all var(--dur-base) var(--ease-bounce)',
      whiteSpace: 'nowrap',
      padding: '6px 12px 7px',
      background: 'var(--paper-50)',
      color: 'var(--ink-900)',
      border: '2px solid var(--ink-900)',
      borderRadius: 'var(--radius-pill)',
      font: '700 22px/1 var(--font-hand)',
      boxShadow: 'var(--shadow-hard-sm)'
    }
  }, label));
}
Object.assign(__ds_scope, { Hotspot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Hotspot.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function SiteHeader({
  links = [],
  active,
  onNavigate,
  wordmarkSrc,
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap',
      padding: '16px 32px',
      background: 'var(--teal-500)',
      color: 'var(--white)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate('home');
    },
    style: {
      display: 'flex',
      color: 'inherit',
      textDecoration: 'none'
    }
  }, wordmarkSrc ? /*#__PURE__*/React.createElement("img", {
    src: wordmarkSrc,
    alt: "Livvy's Library",
    style: {
      height: 56,
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 900,
      fontSize: 34,
      lineHeight: 1
    }
  }, "Livvy\u2019s Library")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, links.map(l => {
    const on = l.id === active;
    return /*#__PURE__*/React.createElement("a", {
      key: l.id,
      href: l.href || '#',
      onClick: e => {
        if (!l.href) {
          e.preventDefault();
          onNavigate && onNavigate(l.id);
        }
      },
      target: l.href ? '_blank' : undefined,
      rel: "noreferrer",
      style: {
        padding: '8px 14px',
        borderRadius: 'var(--radius-pill)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 700,
        fontSize: 15,
        textDecoration: 'none',
        color: on ? 'var(--ink-900)' : 'var(--white)',
        background: on ? 'var(--sunflower-500)' : 'transparent',
        border: '2px solid ' + (on ? 'var(--ink-900)' : 'transparent'),
        transform: on ? 'rotate(-2deg)' : 'none'
      }
    }, l.label);
  })));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const CYCLE = ['var(--sunflower-500)', 'var(--bubblegum-400)', 'var(--sky-400)', 'var(--apricot-300)', 'var(--violet-200)'];
function Tabs({
  tabs = [],
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      borderBottom: 'var(--border-thick) solid var(--ink-900)'
    }
  }, tabs.map((t, i) => {
    const on = t.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(t.id),
      style: {
        padding: on ? '12px 18px 12px' : '9px 16px 8px',
        marginBottom: -3,
        fontFamily: 'var(--font-ui)',
        fontWeight: 700,
        fontSize: 15,
        color: 'var(--ink-900)',
        background: on ? CYCLE[i % CYCLE.length] : 'var(--paper-200)',
        border: 'var(--border-thick) solid var(--ink-900)',
        borderBottomColor: on ? CYCLE[i % CYCLE.length] : 'var(--ink-900)',
        borderRadius: '10px 10px 0 0',
        cursor: 'pointer'
      }
    }, t.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/AboutPage.jsx
try { (() => {
function AboutPage({
  go
}) {
  const {
    Button,
    Sticker
  } = window.LivvySLibraryDesignSystem_f4ed57;
  const D = window.LL_DATA;
  return /*#__PURE__*/React.createElement(Shell, {
    go: go,
    active: "about",
    label: "About"
  }, /*#__PURE__*/React.createElement(Hero, {
    img: "../../assets/collage/crown.png",
    imgH: 220,
    title: "Hi, I\u2019m Livvy",
    intro: "Reader, runner, self-appointed passenger princess. This is my little library on the internet."
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      padding: '56px 32px 80px',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '400 var(--fs-body-lg)/1.65 var(--font-serif)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, "I started Livvy\u2019s Library because my friends got tired of me reviewing books at them over voice notes. Now I do it here instead \u2014 reviews, book-to-screen deep dives, and the odd essay about why reading is never just reading."), /*#__PURE__*/React.createElement("p", null, "I\u2019ll read almost anything: sweeping sci-fi, sharp literary fiction, Austen retellings and, yes, hockey romance. If a book made me feel something, it ends up on this shelf."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "violet",
    href: D.goodreads,
    target: "_blank",
    iconRight: "arrow-up-right"
  }, "Find me on Goodreads"), /*#__PURE__*/React.createElement(Button, {
    variant: "paper",
    onClick: () => go('favourites'),
    icon: "heart"
  }, "My favourites"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--teal-500)',
      borderRadius: 'var(--radius-lg)',
      border: '3px solid var(--ink-900)',
      padding: 24,
      display: 'grid',
      placeItems: 'center',
      minHeight: 300
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: D.goodreads,
    target: "_blank",
    rel: "noreferrer"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/collage/goodreads-sticker.png",
    alt: "Find me on Goodreads",
    style: {
      width: 200,
      display: 'block',
      transform: 'rotate(6deg)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -22,
      bottom: -26
    }
  }, /*#__PURE__*/React.createElement(Sticker, {
    color: "pink",
    shape: "blob",
    size: 110,
    tilt: -10
  }, "Say hi!")))));
}
window.AboutPage = AboutPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/AboutPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/FavouritesPage.jsx
try { (() => {
function FavouritesPage({
  go
}) {
  const {
    ArticleCard,
    BookSpine,
    Tabs
  } = window.LivvySLibraryDesignSystem_f4ed57;
  const D = window.LL_DATA;
  const favs = D.favourites.map(k => ({
    k,
    ...D.reviews[k]
  }));
  const genres = ['All', ...new Set(favs.map(f => f.genre))];
  const [tab, setTab] = React.useState('All');
  const shown = favs.filter(f => tab === 'All' || f.genre === tab);
  return /*#__PURE__*/React.createElement(Shell, {
    go: go,
    active: "favourites",
    label: "Favourites"
  }, /*#__PURE__*/React.createElement(Hero, {
    img: "../../assets/collage/favourites-heart.png",
    title: "My favourites",
    intro: "The books I push into people\u2019s hands. Pull one off the shelf."
  }), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--wood-700)',
      backgroundImage: 'linear-gradient(var(--wood-900),var(--wood-700) 30%)',
      padding: '36px 32px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      display: 'flex',
      gap: 10,
      alignItems: 'flex-end',
      minHeight: 250
    }
  }, favs.map((f, i) => /*#__PURE__*/React.createElement(BookSpine, {
    key: f.k,
    title: f.title,
    author: f.author,
    color: f.color,
    orientation: "vertical",
    length: [330, 280, 380, 250][i],
    thickness: [64, 58, 70, 56][i],
    tilt: i === 3 ? 5 : 0,
    onClick: () => go('review:' + f.k)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 22,
      background: 'var(--wood-500)',
      margin: '0 -32px',
      boxShadow: '0 6px 0 var(--wood-900)'
    }
  })), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      padding: '48px 32px 72px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: genres.map(g => ({
      id: g,
      label: g
    })),
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))',
      gap: 28,
      marginTop: 32
    }
  }, shown.map((f, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: f.k,
    title: f.headline,
    excerpt: f.excerpt,
    category: f.genre,
    categoryColor: ['pink', 'sunflower', 'sky', 'coral'][i % 4],
    rating: f.rating,
    date: f.date,
    readTime: f.read,
    tilt: [-1, 1, -0.5, 0.8][i % 4],
    onClick: () => go('review:' + f.k)
  })))));
}
window.FavouritesPage = FavouritesPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/FavouritesPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/Landing.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Landing({
  go
}) {
  const {
    Hotspot
  } = window.LivvySLibraryDesignSystem_f4ed57;
  const D = window.LL_DATA;
  const spots = [{
    x: 37.2,
    y: 4.6,
    w: 25.5,
    h: 20.4,
    label: 'Home',
    on: () => go('home')
  }, {
    x: 21.6,
    y: 8.8,
    w: 13.5,
    h: 23.1,
    label: 'Find my favourites',
    on: () => go('favourites'),
    shape: 'circle',
    tilt: -3
  }, {
    x: 63.3,
    y: 1.4,
    w: 12.8,
    h: 22.7,
    label: 'Reading is political!',
    on: () => go('political'),
    shape: 'circle',
    tilt: 4
  }, {
    x: 71.9,
    y: 14.4,
    w: 14.8,
    h: 24,
    label: 'About me',
    on: () => go('about'),
    tilt: -2
  }, {
    x: 88.3,
    y: 11.6,
    w: 9.4,
    h: 16.7,
    label: 'Find me on Goodreads',
    href: D.goodreads,
    shape: 'circle',
    tilt: 5
  }, {
    x: 0,
    y: 45.8,
    w: 13.8,
    h: 34.7,
    label: 'Book-to-screen',
    on: () => go('adaptations'),
    tilt: 2
  }, {
    x: 20.8,
    y: 57.9,
    w: 18.2,
    h: 8.3,
    label: 'Read: Dune',
    on: () => go('review:dune')
  }, {
    x: 22.9,
    y: 66.7,
    w: 21.1,
    h: 9.3,
    label: 'Read: The Other Bennet Sister',
    on: () => go('review:bennet')
  }, {
    x: 21.4,
    y: 76.4,
    w: 22.6,
    h: 10.6,
    label: 'Read: The Poisonwood Bible',
    on: () => go('review:poisonwood')
  }, {
    x: 42.6,
    y: 50.5,
    w: 8.2,
    h: 38.9,
    label: 'Read: The Deal',
    on: () => go('review:deal'),
    tilt: 3
  }];
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": "Landing",
    style: {
      minHeight: '100vh',
      background: 'var(--teal-500)',
      display: 'grid',
      placeItems: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 'min(100vw, 177.78vh)',
      aspectRatio: '16/9'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/collage/bookshelf-collage.png",
    alt: "Livvy's Library \u2014 a bookshelf collage",
    style: {
      width: '100%',
      height: '100%',
      display: 'block'
    }
  }), spots.map(s => /*#__PURE__*/React.createElement(Hotspot, _extends({
    key: s.label
  }, s, {
    onClick: s.on
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '1.6%',
      bottom: '4%',
      color: 'var(--white)',
      font: '700 clamp(16px,1.8vw,30px)/1 var(--font-hand)',
      transform: 'rotate(-4deg)'
    }
  }, "psst \u2014 everything\u2019s clickable \u2191")));
}
window.Landing = Landing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/Landing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/ListingPage.jsx
try { (() => {
const LISTS = {
  adaptations: {
    title: 'Book-to-screen',
    img: '../../assets/collage/adaptation-flyer.png',
    intro: 'Everything I’ve written about books becoming films and series — the faithful, the fumbled and the frankly better. Plus our Adaptation Time book club.',
    key: 'adaptations'
  },
  political: {
    title: 'Reading is political!',
    img: '../../assets/collage/reading-is-political.png',
    intro: 'Essays on who gets published, who gets banned, and why what we read (and who we read) matters.',
    key: 'political'
  }
};
function ListingPage({
  go,
  id
}) {
  const {
    ArticleCard,
    Tabs
  } = window.LivvySLibraryDesignSystem_f4ed57;
  const L = LISTS[id];
  const items = window.LL_DATA[L.key];
  const cats = ['All', ...new Set(items.map(i => i.category))];
  const [tab, setTab] = React.useState('All');
  const shown = items.filter(i => tab === 'All' || i.category === tab);
  return /*#__PURE__*/React.createElement(Shell, {
    go: go,
    active: id,
    label: L.title
  }, /*#__PURE__*/React.createElement(Hero, {
    img: L.img,
    title: L.title,
    intro: L.intro
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      padding: '40px 32px 72px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: cats.map(c => ({
      id: c,
      label: c
    })),
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))',
      gap: 28,
      marginTop: 32
    }
  }, shown.map((a, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: a.title,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    categoryColor: a.color,
    date: a.date,
    readTime: a.read,
    tilt: [-1, 1, -0.5, 0.8][i % 4],
    onClick: () => {}
  })))));
}
window.ListingPage = ListingPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/ListingPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/ReviewPage.jsx
try { (() => {
function ReviewPage({
  go,
  id
}) {
  const {
    BookSpine,
    StarRating,
    Tag,
    PullQuote,
    Button,
    IconButton,
    Input,
    Checkbox
  } = window.LivvySLibraryDesignSystem_f4ed57;
  const D = window.LL_DATA;
  const r = D.reviews[id];
  const keys = Object.keys(D.reviews);
  const next = keys[(keys.indexOf(id) + 1) % keys.length];
  const [saved, setSaved] = React.useState(false);
  const [opt, setOpt] = React.useState(true);
  const [sent, setSent] = React.useState(false);
  const P = {
    margin: '0 0 22px',
    font: '400 var(--fs-body)/var(--lh-body) var(--font-serif)',
    textWrap: 'pretty'
  };
  return /*#__PURE__*/React.createElement(Shell, {
    go: go,
    label: 'Review: ' + r.title
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--teal-500)',
      color: 'var(--white)',
      padding: '48px 32px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      display: 'flex',
      gap: 48,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(BookSpine, {
    title: r.title,
    author: r.author,
    color: r.color,
    length: 360,
    thickness: 78,
    tilt: -4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 360px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    color: "sunflower"
  }, "Review"), /*#__PURE__*/React.createElement(Tag, {
    color: "paper",
    tilt: 2
  }, r.genre)), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: 'italic 900 clamp(40px,5vw,68px)/1 var(--font-display)',
      letterSpacing: '-0.02em',
      textWrap: 'balance'
    }
  }, r.headline), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap',
      font: '600 15px var(--font-ui)',
      color: 'var(--teal-50)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--paper-50)',
      padding: '6px 12px',
      borderRadius: 999,
      border: '2px solid var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    value: r.rating,
    size: 18
  })), /*#__PURE__*/React.createElement("span", null, r.author, " \xB7 ", r.date, " \xB7 ", r.read))))), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 'var(--content-width)',
      margin: '0 auto',
      padding: '48px 32px 24px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      float: 'right',
      maxWidth: 150,
      margin: '0 0 12px 20px',
      font: '700 26px/1.05 var(--font-hand)',
      color: 'var(--raspberry-500)',
      transform: 'rotate(6deg)',
      textAlign: 'center'
    }
  }, r.note), /*#__PURE__*/React.createElement("p", {
    style: {
      ...P,
      fontSize: 'var(--fs-body-lg)'
    }
  }, r.excerpt, " I went in expecting one thing and came out the other side having texted three friends about it before breakfast."), /*#__PURE__*/React.createElement("p", {
    style: P
  }, "Without spoilers: the opening chapters ask for patience. Stick with it. By the halfway mark I had stopped reading \u201Cjust one more chapter\u201D and started cancelling plans."), /*#__PURE__*/React.createElement(PullQuote, {
    cite: r.author + ', ' + r.title,
    color: r.color === 'pink' ? 'sky' : 'pink'
  }, r.quote), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'italic 800 var(--fs-h2)/1.1 var(--font-display)',
      margin: '36px 0 14px'
    }
  }, "Who should read it?"), /*#__PURE__*/React.createElement("p", {
    style: P
  }, "Anyone who likes their stories with a bit of bite. If you\u2019ve read it, tell me what you thought \u2014 I\u2019m always on Goodreads, probably adding things to my TBR that I will never get to."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      flexWrap: 'wrap',
      padding: '20px 0',
      borderTop: '3px dashed var(--paper-300)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    icon: saved ? 'heart' : undefined,
    variant: saved ? 'pink' : 'primary',
    onClick: () => setSaved(!saved)
  }, saved ? 'On my list!' : 'Add to my TBR'), /*#__PURE__*/React.createElement(Button, {
    variant: "violet",
    href: D.goodreads,
    target: "_blank",
    iconRight: "arrow-up-right"
  }, "See it on Goodreads"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "share-2",
    label: "Share",
    color: "sunflower"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "bookmark",
    label: "Save",
    color: "pink"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 'var(--content-width)',
      margin: '0 auto 64px',
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--butter-300)',
      border: '3px solid var(--ink-900)',
      borderRadius: 'var(--radius-lg)',
      padding: 28,
      boxShadow: 'var(--shadow-hard)',
      transform: 'rotate(-0.6deg)'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'italic 800 30px/1.1 var(--font-display)'
    }
  }, "You\u2019re on the list! ", /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 26px var(--font-hand)',
      color: 'var(--raspberry-500)'
    }
  }, "see you in your inbox")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '0 0 14px',
      font: 'italic 800 30px/1.1 var(--font-display)'
    }
  }, "Get new reviews in your inbox"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-end',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "mail",
    placeholder: "you@bookworm.com",
    style: {
      flex: '1 1 240px'
    }
  }), /*#__PURE__*/React.createElement(Button, {
    onClick: () => setSent(true)
  }, "Sign me up")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: "Book-to-screen posts too",
    checked: opt,
    onChange: setOpt,
    color: "pink"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "paper",
    icon: "arrow-left",
    onClick: () => go('home')
  }, "Back to the shelf"), /*#__PURE__*/React.createElement(Button, {
    variant: "pink",
    iconRight: "arrow-right",
    onClick: () => go('review:' + next)
  }, "Next: ", D.reviews[next].title))));
}
window.ReviewPage = ReviewPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/ReviewPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/Shell.jsx
try { (() => {
const NAV = [{
  id: 'favourites',
  label: 'Favourites'
}, {
  id: 'adaptations',
  label: 'Book-to-screen'
}, {
  id: 'political',
  label: 'Reading is political'
}, {
  id: 'about',
  label: 'About'
}, {
  id: 'goodreads',
  label: 'Goodreads ↗',
  href: 'https://www.goodreads.com/olivia_theron'
}];
function Shell({
  go,
  active,
  children,
  label
}) {
  const {
    SiteHeader
  } = window.LivvySLibraryDesignSystem_f4ed57;
  return /*#__PURE__*/React.createElement("div", {
    "data-screen-label": label,
    style: {
      minHeight: '100vh',
      background: 'var(--paper-100)',
      color: 'var(--ink-900)',
      overflowX: 'clip'
    }
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    wordmarkSrc: "../../assets/collage/wordmark.png",
    links: NAV,
    active: active,
    onNavigate: go,
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 5
    }
  }), children, /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--teal-700)',
      color: 'var(--teal-100)',
      padding: '28px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12,
      fontFamily: 'var(--font-ui)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 24px/1 var(--font-hand)',
      color: 'var(--white)'
    }
  }, "thanks for stopping by the shelf \u2661"), /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Livvy\u2019s Library")));
}
function Hero({
  img,
  title,
  intro,
  imgH = 200,
  color = 'var(--teal-500)'
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: color,
      color: 'var(--white)',
      padding: '40px 32px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--wide-width)',
      margin: '0 auto',
      display: 'flex',
      gap: 36,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, img && /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    style: {
      height: imgH,
      flex: 'none',
      transform: 'rotate(-4deg)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 340px'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      font: 'italic 900 clamp(44px,6vw,80px)/0.98 var(--font-display)',
      letterSpacing: '-0.02em',
      textWrap: 'balance'
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '16px 0 0',
      font: '400 20px/1.55 var(--font-serif)',
      color: 'var(--teal-50)',
      maxWidth: 560,
      textWrap: 'pretty'
    }
  }, intro))));
}
Object.assign(window, {
  Shell,
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/blog/data.js
try { (() => {
window.LL_DATA = {
  goodreads: 'https://www.goodreads.com/olivia_theron',
  reviews: {
    dune: {
      title: 'Dune',
      author: 'Frank Herbert',
      color: 'apricot',
      genre: 'Sci-fi',
      rating: 4.5,
      headline: 'Dune made me love sand (sort of)',
      date: '4 Oct 2026',
      read: '7 min read',
      note: 'the spice must flow',
      quote: 'Fear is the mind-killer.',
      excerpt: 'I put Arrakis off for years because everyone described it like homework. Reader, it is not homework.'
    },
    bennet: {
      title: 'The Other Bennet Sister',
      author: 'Janice Hadlow',
      color: 'coral',
      genre: 'Historical',
      rating: 4,
      headline: 'Justice for Mary Bennet',
      date: '21 Sep 2026',
      read: '5 min read',
      note: 'mary deserved better',
      quote: 'She had always been the sister nobody looked at twice.',
      excerpt: 'The middle Bennet sister finally gets a whole book, and it turns out she was the interesting one all along.'
    },
    poisonwood: {
      title: 'The Poisonwood Bible',
      author: 'Barbara Kingsolver',
      color: 'pink',
      genre: 'Literary',
      rating: 5,
      headline: 'Five voices, one Congo, zero chill',
      date: '2 Sep 2026',
      read: '9 min read',
      note: 'still thinking about it',
      quote: 'Everything you’re sure is right can be wrong in another place.',
      excerpt: 'A missionary family, five narrators and a book that quietly takes apart everything the father believes.'
    },
    deal: {
      title: 'The Deal',
      author: 'Elle Kennedy',
      color: 'salmon',
      genre: 'Romance',
      rating: 4,
      headline: 'The Deal: a hockey romance I didn’t want to like',
      date: '15 Aug 2026',
      read: '4 min read',
      note: 'blushing on the bus',
      quote: 'It was supposed to be a deal. Strictly business.',
      excerpt: 'Fake dating, a tutoring arrangement and a hockey captain. I rolled my eyes for ten pages and then I couldn’t stop.'
    }
  },
  favourites: ['poisonwood', 'dune', 'bennet', 'deal'],
  adaptations: [{
    title: 'Dune vs Dune: Part Two — did Villeneuve get it?',
    category: 'Book vs film',
    color: 'coral',
    date: '28 Sep 2026',
    read: '8 min read',
    excerpt: 'The worms are perfect. The inner monologue is gone. Here’s what we lost and gained.'
  }, {
    title: 'Pride & Prejudice (2005): the hand flex, explained',
    category: 'Book vs film',
    color: 'pink',
    date: '9 Sep 2026',
    read: '5 min read',
    excerpt: 'Why one tiny added moment says more than three chapters of Austen.'
  }, {
    title: 'Book club: what should we adapt next?',
    category: 'Book club',
    color: 'sunflower',
    date: '1 Sep 2026',
    read: '3 min read',
    excerpt: 'Vote for our next read-then-watch pick. Snacks are mandatory.'
  }, {
    title: 'Normal People on screen was better. Fight me.',
    category: 'Hot take',
    color: 'violet',
    date: '12 Aug 2026',
    read: '6 min read',
    excerpt: 'Sometimes the adaptation understands the book better than I did.'
  }],
  political: [{
    title: 'Why I read banned books on purpose',
    category: 'Essay',
    color: 'violet',
    date: '25 Sep 2026',
    read: '7 min read',
    excerpt: 'Every list of “dangerous” books is a list of what someone is scared of.'
  }, {
    title: 'The Poisonwood Bible and the stories we tell about Africa',
    category: 'Essay',
    color: 'sunflower',
    date: '5 Sep 2026',
    read: '10 min read',
    excerpt: 'Reading Kingsolver as a South African, and what the book gets right about empire.'
  }, {
    title: 'Reading women on purpose for a year',
    category: 'Challenge',
    color: 'pink',
    date: '20 Jul 2026',
    read: '6 min read',
    excerpt: 'Twelve months, forty books, and what changed about how I pick what to read.'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/blog/data.js", error: String((e && e.message) || e) }); }

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.BookSpine = __ds_scope.BookSpine;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.StarRating = __ds_scope.StarRating;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Sticker = __ds_scope.Sticker;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Hotspot = __ds_scope.Hotspot;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
