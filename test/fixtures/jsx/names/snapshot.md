## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="const"
    declarations: VariableDeclarator[6,27]
      id: Identifier[6,13] name="members"
      init: JSXElement[16,27]
        openingElement: JSXOpeningElement[16,27] selfClosing
          name: JSXMemberExpression[17,22]
            object: JSXMemberExpression[17,20]
              object: JSXIdentifier[17,18] name="a"
              property: JSXIdentifier[19,20] name="b"
            property: JSXIdentifier[21,22] name="c"
          attributes: JSXAttribute[23,24]
            name: JSXIdentifier[23,24] name="d"
  body[1]: VariableDeclaration[29,62] kind="const"
    declarations: VariableDeclarator[35,61]
      id: Identifier[35,41] name="closed"
      init: JSXElement[44,61]
        openingElement: JSXOpeningElement[44,51]
          name: JSXMemberExpression[45,50]
            object: JSXIdentifier[45,46] name="A"
            property: JSXIdentifier[49,50] name="B"
        children: JSXText[51,55] value="text" raw="text"
        closingElement: JSXClosingElement[55,61]
          name: JSXMemberExpression[57,60]
            object: JSXIdentifier[57,58] name="A"
            property: JSXIdentifier[59,60] name="B"
  body[2]: VariableDeclaration[63,91] kind="const"
    declarations: VariableDeclarator[69,90]
      id: Identifier[69,77] name="instance"
      init: JSXElement[80,90]
        openingElement: JSXOpeningElement[80,90] selfClosing
          name: JSXMemberExpression[81,87]
            object: JSXIdentifier[81,85] name="this"
            property: JSXIdentifier[86,87] name="b"
  body[3]: VariableDeclaration[92,114] kind="const"
    declarations: VariableDeclarator[98,113]
      id: Identifier[98,102] name="self"
      init: JSXElement[105,113]
        openingElement: JSXOpeningElement[105,113] selfClosing
          name: JSXIdentifier[106,110] name="this"
  body[4]: VariableDeclaration[115,156] kind="const"
    declarations: VariableDeclarator[121,155]
      id: Identifier[121,131] name="namespaced"
      init: JSXElement[134,155]
        openingElement: JSXOpeningElement[134,147]
          name: JSXNamespacedName[135,138]
            namespace: JSXIdentifier[135,136] name="a"
            name: JSXIdentifier[137,138] name="b"
          attributes: JSXAttribute[139,146]
            name: JSXNamespacedName[139,142]
              namespace: JSXIdentifier[139,140] name="c"
              name: JSXIdentifier[141,142] name="d"
            value: Literal[143,146] value="e" raw="\"e\""
        closingElement: JSXClosingElement[147,155]
          name: JSXNamespacedName[149,154]
            namespace: JSXIdentifier[149,150] name="a"
            name: JSXIdentifier[153,154] name="b"
  body[5]: VariableDeclaration[157,208] kind="const"
    declarations: VariableDeclarator[163,207]
      id: Identifier[163,171] name="keywords"
      init: JSXElement[174,207]
        openingElement: JSXOpeningElement[174,192]
          name: JSXIdentifier[175,180] name="class"
          attributes[0]: JSXAttribute[181,188]
            name: JSXIdentifier[181,184] name="for"
            value: Literal[185,188] value="a" raw="\"a\""
          attributes[1]: JSXAttribute[189,191]
            name: JSXIdentifier[189,191] name="if"
        children: JSXElement[192,199]
          openingElement: JSXOpeningElement[192,199] selfClosing
            name: JSXIdentifier[193,196] name="new"
        closingElement: JSXClosingElement[199,207]
          name: JSXIdentifier[201,206] name="class"
  body[6]: VariableDeclaration[209,239] kind="const"
    declarations: VariableDeclarator[215,238]
      id: Identifier[215,222] name="hyphens"
      init: JSXElement[225,238]
        openingElement: JSXOpeningElement[225,238] selfClosing
          name: JSXIdentifier[226,230] name="a-b-"
          attributes: JSXAttribute[231,235]
            name: JSXIdentifier[231,235] name="c--d"
  body[7]: VariableDeclaration[240,271] kind="const"
    declarations: VariableDeclarator[246,270]
      id: Identifier[246,253] name="letters"
      init: JSXElement[256,270]
        openingElement: JSXOpeningElement[256,270] selfClosing
          name: JSXIdentifier[257,259] name="éa"
          attributes[0]: JSXAttribute[260,262]
            name: JSXIdentifier[260,262] name="$a"
          attributes[1]: JSXAttribute[263,265]
            name: JSXIdentifier[263,265] name="_b"
          attributes[2]: JSXAttribute[266,267]
            name: JSXIdentifier[266,267] name="c"
```

## prints {"mode":"beautify"}: code

```
const members = <a.b.c d />;
const closed = <A.B>text</A.B>;
const instance = <this.b />;
const self = <this />;
const namespaced = <a:b c:d="e"></a:b>;
const keywords = (
  <class for="a" if>
    <new />
  </class>
);
const hyphens = <a-b- c--d />;
const letters = <éa $a _b c />;
```

## prints {"mode":"minify"}: code

```
const members=<a.b.c d/>;const closed=<A.B>text</A.B>;const instance=<this.b/>;const self=<this/>;const namespaced=<a:b c:d="e"></a:b>;const keywords=<class for="a"if><new/></class>;const hyphens=<a-b- c--d/>;const letters=<éa $a _b c/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const members = /*#__PURE__*/_jsx(a.b.c, { d: true });
const closed = /*#__PURE__*/_jsx(A.B, { children: "text" });
const instance = /*#__PURE__*/_jsx(this.b, {});
const self = /*#__PURE__*/_jsx(this, {});
const namespaced = /*#__PURE__*/_jsx("a:b", { "c:d": "e" });
const keywords =
  /*#__PURE__*/_jsx("class", {
    for: "a",
    if: true,
    children: /*#__PURE__*/_jsx("new", {}),
  });
const hyphens = /*#__PURE__*/_jsx("a-b-", { "c--d": true });
const letters = /*#__PURE__*/_jsx(éa, { $a: true, _b: true, c: true });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const members=/*#__PURE__*/React.createElement(a.b.c,{d:true});const closed=/*#__PURE__*/React.createElement(A.B,null,"text");const instance=/*#__PURE__*/React.createElement(this.b,null);const self=/*#__PURE__*/React.createElement(this,null);const namespaced=/*#__PURE__*/React.createElement("a:b",{"c:d":"e"});const keywords=/*#__PURE__*/React.createElement("class",{for:"a",if:true},/*#__PURE__*/React.createElement("new",null));const hyphens=/*#__PURE__*/React.createElement("a-b-",{"c--d":true});const letters=/*#__PURE__*/React.createElement(éa,{$a:true,_b:true,c:true});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const members=/*#__PURE__*/_jsxDEV(a.b.c,{d:true},void 0,false);const closed=/*#__PURE__*/_jsxDEV(A.B,{children:"text"},void 0,false);const instance=/*#__PURE__*/_jsxDEV(this.b,{},void 0,false);const self=/*#__PURE__*/_jsxDEV(this,{},void 0,false);const namespaced=/*#__PURE__*/_jsxDEV("a:b",{"c:d":"e"},void 0,false);const keywords=/*#__PURE__*/_jsxDEV("class",{for:"a",if:true,children:/*#__PURE__*/_jsxDEV("new",{},void 0,false)},void 0,false);const hyphens=/*#__PURE__*/_jsxDEV("a-b-",{"c--d":true},void 0,false);const letters=/*#__PURE__*/_jsxDEV(éa,{$a:true,_b:true,c:true},void 0,false);
```
