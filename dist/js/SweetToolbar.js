var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// app/sass/SweetToolbar.sass
var require_SweetToolbar = __commonJS({
  "app/sass/SweetToolbar.sass"() {
  }
});

// app/components/SweetToolbar.js
var SweetToolbar_exports = {};
__export(SweetToolbar_exports, {
  default: () => SweetToolbar_default
});
module.exports = __toCommonJS(SweetToolbar_exports);
var import_react = __toESM(require("react"));
var import_classnames = __toESM(require("classnames"));
var import_create_react_class = __toESM(require("create-react-class"));
var IconFa = __toESM(require("react-icons/fa"));
var IconMd = __toESM(require("react-icons/md"));
require_SweetToolbar();
var SweetToolbar_default = (0, import_create_react_class.default)({
  getInitialState() {
    return {
      initConfigLen: this.props.initConfig.length,
      isMainIconHide: false,
      isMainIconClicked: false,
      isSubIconHide: true,
      isSubIconShow: false,
      isCancelIconClicked: false,
      isCancelIconShow: false
    };
  },
  componentWillMount() {
  },
  _handleMainIconClick: function() {
    console.log("Click Main icon");
    const that = this;
    this.setState({
      isMainIconClicked: true
    });
    setTimeout(function() {
      that.setState({
        isMainIconClicked: false,
        isMainIconHide: true,
        isSubIconHide: false,
        isSubIconShow: true
      });
    }, 520);
    setTimeout(function() {
      that.setState({
        isCancelIconShow: true
      });
    }, that.state.initConfigLen * 50 + 320);
  },
  _handleSubIconClick: function(clickFn) {
    console.log("click");
    if (typeof clickFn === "function") {
      clickFn();
    }
  },
  _handleCancelIconClick: function() {
    console.log("Click cancel icon");
    const that = this;
    this.setState({
      isCancelIconClicked: true
    });
    setTimeout(function() {
      that.setState({
        isMainIconHide: false,
        isSubIconHide: true,
        isSubIconShow: false,
        isCancelIconShow: false,
        isCancelIconClicked: false
      });
    }, that.state.initConfigLen * 50 + 100);
  },
  _genRows: function(initConfig) {
    const that = this;
    let result = [];
    let index = 0;
    initConfig.forEach(function(config) {
      const defaultClasses = "icon-sub sub-" + index + " " + config.iconName;
      const Icon = IconFa[config.iconName];
      const style = {
        animationDuration: index * 50 + 100 + "ms"
      };
      let subIconClassed = (0, import_classnames.default)(defaultClasses, { "hide": that.state.isSubIconHide, "show": that.state.isSubIconShow });
      result.push(
        /* @__PURE__ */ import_react.default.createElement("div", { key: "icon-sub--" + index, style, className: subIconClassed, onClick: that._handleSubIconClick.bind(that, config.clickFn) }, /* @__PURE__ */ import_react.default.createElement(Icon, null))
      );
      index = index + 1;
    });
    return result;
  },
  render: function() {
    let mainIconClasses = (0, import_classnames.default)("icon-main share", { "hide": this.state.isMainIconHide, "clicked": this.state.isMainIconClicked });
    let cancelIconClasses = (0, import_classnames.default)("icon-cancel close", { "show": this.state.isCancelIconShow, "clicked": this.state.isCancelIconClicked });
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "sweet-toolbar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: mainIconClasses, onClick: this._handleMainIconClick }, /* @__PURE__ */ import_react.default.createElement(IconMd.MdShare, null)), this._genRows(this.props.initConfig), /* @__PURE__ */ import_react.default.createElement("div", { className: cancelIconClasses, onClick: this._handleCancelIconClick }, /* @__PURE__ */ import_react.default.createElement(IconMd.MdClose, null)));
  }
});
