## parses: tree

```
Program[0,590] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,9] name="key"
      init: JSXElement[12,33]
        openingElement: JSXOpeningElement[12,33] selfClosing
          name: JSXIdentifier[13,14] name="a"
          attributes[0]: JSXAttribute[15,20]
            name: JSXIdentifier[15,16] name="b"
            value: JSXExpressionContainer[17,20]
              expression: Literal[18,19] value=1 raw="1"
          attributes[1]: JSXAttribute[21,28]
            name: JSXIdentifier[21,24] name="key"
            value: Literal[25,28] value="c" raw="\"c\""
          attributes[2]: JSXAttribute[29,30]
            name: JSXIdentifier[29,30] name="d"
  body[1]: VariableDeclaration[35,74] kind="const"
    declarations: VariableDeclarator[41,73]
      id: Identifier[41,50] name="keyBefore"
      init: JSXElement[53,73]
        openingElement: JSXOpeningElement[53,73] selfClosing
          name: JSXIdentifier[54,55] name="a"
          attributes[0]: JSXAttribute[56,63]
            name: JSXIdentifier[56,59] name="key"
            value: JSXExpressionContainer[60,63]
              expression: Identifier[61,62] name="b"
          attributes[1]: JSXSpreadAttribute[64,70]
            argument: Identifier[68,69] name="c"
  body[2]: VariableDeclaration[75,121] kind="const"
    declarations: VariableDeclarator[81,120]
      id: Identifier[81,89] name="keyAfter"
      init: JSXElement[92,120]
        openingElement: JSXOpeningElement[92,110]
          name: JSXIdentifier[93,94] name="a"
          attributes[0]: JSXSpreadAttribute[95,101]
            argument: Identifier[99,100] name="b"
          attributes[1]: JSXAttribute[102,109]
            name: JSXIdentifier[102,105] name="key"
            value: Literal[106,109] value="c" raw="\"c\""
        children[0]: JSXExpressionContainer[110,113]
          expression: Identifier[111,112] name="d"
        children[1]: JSXExpressionContainer[113,116]
          expression: Identifier[114,115] name="e"
        closingElement: JSXClosingElement[116,120]
          name: JSXIdentifier[118,119] name="a"
  body[3]: VariableDeclaration[122,150] kind="const"
    declarations: VariableDeclarator[128,149]
      id: Identifier[128,134] name="spread"
      init: JSXElement[137,149]
        openingElement: JSXOpeningElement[137,149] selfClosing
          name: JSXIdentifier[138,139] name="a"
          attributes: JSXSpreadAttribute[140,146]
            argument: Identifier[144,145] name="b"
  body[4]: VariableDeclaration[151,188] kind="const"
    declarations: VariableDeclarator[157,187]
      id: Identifier[157,164] name="between"
      init: JSXElement[167,187]
        openingElement: JSXOpeningElement[167,187] selfClosing
          name: JSXIdentifier[168,169] name="a"
          attributes[0]: JSXAttribute[170,171]
            name: JSXIdentifier[170,171] name="b"
          attributes[1]: JSXSpreadAttribute[172,178]
            argument: Identifier[176,177] name="c"
          attributes[2]: JSXAttribute[179,184]
            name: JSXIdentifier[179,180] name="d"
            value: Literal[181,184] value="e" raw="\"e\""
  body[5]: VariableDeclaration[189,253] kind="const"
    declarations: VariableDeclarator[195,252]
      id: Identifier[195,201] name="inline"
      init: JSXElement[204,252]
        openingElement: JSXOpeningElement[204,252] selfClosing
          name: JSXIdentifier[205,206] name="a"
          attributes[0]: JSXSpreadAttribute[207,247]
            argument: ObjectExpression[211,246]
              properties[0]: Property[213,214] shorthand kind="init"
                key: Identifier[213,214] name="b"
                value: Identifier[213,214] name="b"
              properties[1]: Property[216,220] kind="init"
                key: Identifier[216,217] name="c"
                value: Literal[219,220] value=1 raw="1"
              properties[2]: Property[222,228] method kind="init"
                key: Identifier[222,223] name="d"
                value: FunctionExpression[223,228]
                  body: BlockStatement[226,228]
              properties[3]: SpreadElement[230,234]
                argument: Identifier[233,234] name="e"
              properties[4]: Property[236,244] kind="init"
                key: Literal[236,241] value="f-g" raw="\"f-g\""
                value: Literal[243,244] value=2 raw="2"
          attributes[1]: JSXAttribute[248,249]
            name: JSXIdentifier[248,249] name="h"
  body[6]: VariableDeclaration[254,295] kind="const"
    declarations: VariableDeclarator[260,294]
      id: Identifier[260,272] name="inlinedAlone"
      init: JSXElement[275,294]
        openingElement: JSXOpeningElement[275,294] selfClosing
          name: JSXIdentifier[276,277] name="a"
          attributes: JSXSpreadAttribute[278,291]
            argument: ObjectExpression[282,290]
              properties: Property[284,288] kind="init"
                key: Identifier[284,285] name="b"
                value: Literal[287,288] value=1 raw="1"
  body[7]: VariableDeclaration[296,342] kind="const"
    declarations: VariableDeclarator[302,341]
      id: Identifier[302,311] name="prototype"
      init: JSXElement[314,341]
        openingElement: JSXOpeningElement[314,341] selfClosing
          name: JSXIdentifier[315,316] name="a"
          attributes: JSXSpreadAttribute[317,338]
            argument: ObjectExpression[321,337]
              properties: Property[323,335] kind="init"
                key: Identifier[323,332] name="__proto__"
                value: Identifier[334,335] name="b"
  body[8]: VariableDeclaration[343,402] kind="const"
    declarations: VariableDeclarator[349,401]
      id: Identifier[349,364] name="quotedPrototype"
      init: JSXElement[367,401]
        openingElement: JSXOpeningElement[367,401] selfClosing
          name: JSXIdentifier[368,369] name="a"
          attributes[0]: JSXSpreadAttribute[370,396]
            argument: ObjectExpression[374,395]
              properties[0]: Property[376,390] kind="init"
                key: Literal[376,387] value="__proto__" raw="\"__proto__\""
                value: Identifier[389,390] name="b"
              properties[1]: Property[392,393] shorthand kind="init"
                key: Identifier[392,393] name="c"
                value: Identifier[392,393] name="c"
          attributes[1]: JSXAttribute[397,398]
            name: JSXIdentifier[397,398] name="d"
  body[9]: VariableDeclaration[403,456] kind="const"
    declarations: VariableDeclarator[409,455]
      id: Identifier[409,421] name="ownPrototype"
      init: JSXElement[424,455]
        openingElement: JSXOpeningElement[424,455] selfClosing
          name: JSXIdentifier[425,426] name="a"
          attributes: JSXSpreadAttribute[427,452]
            argument: ObjectExpression[431,451]
              properties: Property[433,449] computed kind="init"
                key: Literal[434,445] value="__proto__" raw="\"__proto__\""
                value: Identifier[448,449] name="b"
  body[10]: VariableDeclaration[457,499] kind="const"
    declarations: VariableDeclarator[463,498]
      id: Identifier[463,476] name="prototypeProp"
      init: JSXElement[479,498]
        openingElement: JSXOpeningElement[479,498] selfClosing
          name: JSXIdentifier[480,481] name="a"
          attributes: JSXAttribute[482,495]
            name: JSXIdentifier[482,491] name="__proto__"
            value: JSXExpressionContainer[492,495]
              expression: Identifier[493,494] name="b"
  body[11]: VariableDeclaration[500,539] kind="const"
    declarations: VariableDeclarator[506,538]
      id: Identifier[506,519] name="spreadElement"
      init: JSXElement[522,538]
        openingElement: JSXOpeningElement[522,538] selfClosing
          name: JSXIdentifier[523,524] name="a"
          attributes: JSXSpreadAttribute[525,535]
            argument: JSXElement[529,534]
              openingElement: JSXOpeningElement[529,534] selfClosing
                name: JSXIdentifier[530,531] name="b"
  body[12]: VariableDeclaration[540,589] kind="const"
    declarations: VariableDeclarator[546,588]
      id: Identifier[546,554] name="reserved"
      init: JSXElement[557,588]
        openingElement: JSXOpeningElement[557,588] selfClosing
          name: JSXIdentifier[558,559] name="a"
          attributes[0]: JSXAttribute[560,570]
            name: JSXIdentifier[560,566] name="__self"
            value: JSXExpressionContainer[567,570]
              expression: Identifier[568,569] name="b"
          attributes[1]: JSXAttribute[571,583]
            name: JSXIdentifier[571,579] name="__source"
            value: JSXExpressionContainer[580,583]
              expression: Identifier[581,582] name="c"
          attributes[2]: JSXAttribute[584,585]
            name: JSXIdentifier[584,585] name="d"
```

## prints {"mode":"beautify"}: code

```
const key = <a b={1} key="c" d />;
const keyBefore = <a key={b} {...c} />;
const keyAfter = (
  <a {...b} key="c">
    {d}
    {e}
  </a>
);
const spread = <a {...b} />;
const between = <a b {...c} d="e" />;
const inline = <a {...{ b: b, c: 1, d() {}, ...e, "f-g": 2 }} h />;
const inlinedAlone = <a {...{ b: 1 }} />;
const prototype = <a {...{ __proto__: b }} />;
const quotedPrototype = <a {...{ __proto__: b, c: c }} d />;
const ownPrototype = <a {...{ ["__proto__"]: b }} />;
const prototypeProp = <a __proto__={b} />;
const spreadElement = <a {...<b />} />;
const reserved = <a __self={b} __source={c} d />;
```

## prints {"mode":"minify"}: code

```
const key=<a b={1}key="c"d/>;const keyBefore=<a key={b}{...c}/>;const keyAfter=<a{...b}key="c">{d}{e}</a>;const spread=<a{...b}/>;const between=<a b{...c}d="e"/>;const inline=<a{...{b:b,c:1,d(){},...e,"f-g":2}}h/>;const inlinedAlone=<a{...{b:1}}/>;const prototype=<a{...{__proto__:b}}/>;const quotedPrototype=<a{...{__proto__:b,c:c}}d/>;const ownPrototype=<a{...{["__proto__"]:b}}/>;const prototypeProp=<a __proto__={b}/>;const spreadElement=<a{...<b/>}/>;const reserved=<a __self={b}__source={c}d/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
import { createElement as _createElement } from "react";
const key = /*#__PURE__*/_jsx("a", { b: 1, d: true }, "c");
const keyBefore = /*#__PURE__*/_jsx("a", { ...c }, b);
const keyAfter = /*#__PURE__*/_createElement("a", { ...b, key: "c" }, d, e);
const spread = /*#__PURE__*/_jsx("a", { ...b });
const between = /*#__PURE__*/_jsx("a", { b: true, ...c, d: "e" });
const inline =
  /*#__PURE__*/_jsx("a", { b: b, c: 1, d() {}, ...e, "f-g": 2, h: true });
const inlinedAlone = /*#__PURE__*/_jsx("a", { b: 1 });
const prototype = /*#__PURE__*/_jsx("a", { ...{ __proto__: b } });
const quotedPrototype =
  /*#__PURE__*/_jsx("a", { ...{ __proto__: b, c: c }, d: true });
const ownPrototype = /*#__PURE__*/_jsx("a", { ["__proto__"]: b });
const prototypeProp = /*#__PURE__*/_jsx("a", { ["__proto__"]: b });
const spreadElement = /*#__PURE__*/_jsx("a", { .../*#__PURE__*/_jsx("b", {}) });
const reserved = /*#__PURE__*/_jsx("a", { d: true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const key=/*#__PURE__*/React.createElement("a",{b:1,key:"c",d:true});const keyBefore=/*#__PURE__*/React.createElement("a",{key:b,...c});const keyAfter=/*#__PURE__*/React.createElement("a",{...b,key:"c"},d,e);const spread=/*#__PURE__*/React.createElement("a",b);const between=/*#__PURE__*/React.createElement("a",{b:true,...c,d:"e"});const inline=/*#__PURE__*/React.createElement("a",{b:b,c:1,d(){},...e,"f-g":2,h:true});const inlinedAlone=/*#__PURE__*/React.createElement("a",{b:1});const prototype=/*#__PURE__*/React.createElement("a",{...{__proto__:b}});const quotedPrototype=/*#__PURE__*/React.createElement("a",{...{__proto__:b,c:c},d:true});const ownPrototype=/*#__PURE__*/React.createElement("a",{["__proto__"]:b});const prototypeProp=/*#__PURE__*/React.createElement("a",{["__proto__"]:b});const spreadElement=/*#__PURE__*/React.createElement("a",/*#__PURE__*/React.createElement("b",null));const reserved=/*#__PURE__*/React.createElement("a",{__self:b,__source:c,d:true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";import{createElement as _createElement}from"react";const key=/*#__PURE__*/_jsxDEV("a",{b:1,d:true},"c",false);const keyBefore=/*#__PURE__*/_jsxDEV("a",{...c},b,false);const keyAfter=/*#__PURE__*/_createElement("a",{...b,key:"c"},d,e);const spread=/*#__PURE__*/_jsxDEV("a",{...b},void 0,false);const between=/*#__PURE__*/_jsxDEV("a",{b:true,...c,d:"e"},void 0,false);const inline=/*#__PURE__*/_jsxDEV("a",{b:b,c:1,d(){},...e,"f-g":2,h:true},void 0,false);const inlinedAlone=/*#__PURE__*/_jsxDEV("a",{b:1},void 0,false);const prototype=/*#__PURE__*/_jsxDEV("a",{...{__proto__:b}},void 0,false);const quotedPrototype=/*#__PURE__*/_jsxDEV("a",{...{__proto__:b,c:c},d:true},void 0,false);const ownPrototype=/*#__PURE__*/_jsxDEV("a",{["__proto__"]:b},void 0,false);const prototypeProp=/*#__PURE__*/_jsxDEV("a",{["__proto__"]:b},void 0,false);const spreadElement=/*#__PURE__*/_jsxDEV("a",{.../*#__PURE__*/_jsxDEV("b",{},void 0,false)},void 0,false);const reserved=/*#__PURE__*/_jsxDEV("a",{d:true},void 0,false);
```
