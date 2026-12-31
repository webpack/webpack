## parses: tree

```
Program[0,496] sourceType="module"
  body[0]: ExpressionStatement[0,75]
    expression: CallExpression[0,74]
      callee: Identifier[0,1] name="f"
      arguments[0]: CallExpression[2,12]
        callee: JSXElement[3,8]
          openingElement: JSXOpeningElement[3,8] selfClosing
            name: JSXIdentifier[4,5] name="a"
        arguments: Identifier[10,11] name="b"
      arguments[1]: NewExpression[14,27]
        callee: JSXElement[19,24]
          openingElement: JSXOpeningElement[19,24] selfClosing
            name: JSXIdentifier[20,21] name="a"
      arguments[2]: TaggedTemplateExpression[29,39]
        tag: JSXElement[30,35]
          openingElement: JSXOpeningElement[30,35] selfClosing
            name: JSXIdentifier[31,32] name="a"
        quasi: TemplateLiteral[36,39]
          quasis: TemplateElement[37,38] value={"raw":"x","cooked":"x"} tail
      arguments[3]: MemberExpression[41,50]
        object: JSXElement[42,47]
          openingElement: JSXOpeningElement[42,47] selfClosing
            name: JSXIdentifier[43,44] name="a"
        property: Identifier[49,50] name="b"
      arguments[4]: ChainExpression[52,62]
        expression: MemberExpression[52,62] optional
          object: JSXElement[53,58]
            openingElement: JSXOpeningElement[53,58] selfClosing
              name: JSXIdentifier[54,55] name="a"
          property: Identifier[61,62] name="b"
      arguments[5]: MemberExpression[64,73]
        object: JSXFragment[65,70]
          openingFragment: JSXOpeningFragment[65,67]
          closingFragment: JSXClosingFragment[67,70]
        property: Identifier[72,73] name="c"
  body[1]: ClassDeclaration[76,127]
    id: Identifier[82,91] name="Component"
    superClass: JSXElement[101,106]
      openingElement: JSXOpeningElement[101,106] selfClosing
        name: JSXIdentifier[102,103] name="a"
    body: ClassBody[108,127]
      body: PropertyDefinition[111,125]
        key: Identifier[111,116] name="field"
        value: JSXElement[119,124]
          openingElement: JSXOpeningElement[119,124] selfClosing
            name: JSXIdentifier[120,121] name="a"
  body[2]: VariableDeclaration[128,284] kind="const"
    declarations: VariableDeclarator[134,283]
      id: Identifier[134,142] name="compared"
      init: ArrayExpression[145,283]
        elements[0]: BinaryExpression[148,159] operator="<"
          left: JSXElement[149,154]
            openingElement: JSXOpeningElement[149,154] selfClosing
              name: JSXIdentifier[150,151] name="a"
          right: Identifier[158,159] name="b"
        elements[1]: BinaryExpression[162,173] operator="<"
          left: Identifier[162,163] name="a"
          right: JSXElement[167,172]
            openingElement: JSXOpeningElement[167,172] selfClosing
              name: JSXIdentifier[168,169] name="b"
        elements[2]: BinaryExpression[176,185] operator="<"
          left: Identifier[176,177] name="a"
          right: JSXFragment[180,185]
            openingFragment: JSXOpeningFragment[180,182]
            closingFragment: JSXClosingFragment[182,185]
        elements[3]: BinaryExpression[188,203] operator="<"
          left: BinaryExpression[188,199] operator="+"
            left: Identifier[188,189] name="a"
            right: JSXElement[193,198]
              openingElement: JSXOpeningElement[193,198] selfClosing
                name: JSXIdentifier[194,195] name="a"
          right: Identifier[202,203] name="b"
        elements[4]: BinaryExpression[206,222] operator="<"
          left: BinaryExpression[206,218] operator="+"
            left: Identifier[206,207] name="a"
            right: UnaryExpression[210,218] prefix operator="!"
              argument: JSXElement[212,217]
                openingElement: JSXOpeningElement[212,217] selfClosing
                  name: JSXIdentifier[213,214] name="a"
          right: Identifier[221,222] name="b"
        elements[5]: BinaryExpression[225,243] operator="<"
          left: UnaryExpression[225,239] prefix operator="typeof"
            argument: JSXElement[233,238]
              openingElement: JSXOpeningElement[233,238] selfClosing
                name: JSXIdentifier[234,235] name="a"
          right: Identifier[242,243] name="b"
        elements[6]: BinaryExpression[246,263] operator="<"
          left: BinaryExpression[247,258] operator="+"
            left: JSXElement[248,253]
              openingElement: JSXOpeningElement[248,253] selfClosing
                name: JSXIdentifier[249,250] name="a"
            right: Identifier[257,258] name="b"
          right: Identifier[262,263] name="c"
        elements[7]: BinaryExpression[266,281] operator="<"
          left: UnaryExpression[266,277] prefix operator="-"
            argument: CallExpression[267,277]
              callee: MemberExpression[267,270]
                object: Identifier[267,268] name="a"
                property: Identifier[269,270] name="b"
              arguments: JSXElement[271,276]
                openingElement: JSXOpeningElement[271,276] selfClosing
                  name: JSXIdentifier[272,273] name="a"
          right: Identifier[280,281] name="c"
  body[3]: VariableDeclaration[285,382] kind="const"
    declarations: VariableDeclarator[291,381]
      id: Identifier[291,299] name="operated"
      init: ArrayExpression[302,381]
        elements[0]: BinaryExpression[303,315] operator="<="
          left: JSXElement[304,309]
            openingElement: JSXOpeningElement[304,309] selfClosing
              name: JSXIdentifier[305,306] name="a"
          right: Identifier[314,315] name="b"
        elements[1]: BinaryExpression[317,329] operator="<<"
          left: JSXElement[318,323]
            openingElement: JSXOpeningElement[318,323] selfClosing
              name: JSXIdentifier[319,320] name="a"
          right: Identifier[328,329] name="b"
        elements[2]: BinaryExpression[331,342] operator=">"
          left: JSXElement[332,337]
            openingElement: JSXOpeningElement[332,337] selfClosing
              name: JSXIdentifier[333,334] name="a"
          right: Identifier[341,342] name="b"
        elements[3]: BinaryExpression[344,354] operator="**"
          left: Identifier[344,345] name="a"
          right: JSXElement[349,354]
            openingElement: JSXOpeningElement[349,354] selfClosing
              name: JSXIdentifier[350,351] name="b"
        elements[4]: LogicalExpression[356,366] operator="&&"
          left: Identifier[356,357] name="a"
          right: JSXElement[361,366]
            openingElement: JSXOpeningElement[361,366] selfClosing
              name: JSXIdentifier[362,363] name="b"
        elements[5]: LogicalExpression[368,380] operator="||"
          left: JSXElement[369,374]
            openingElement: JSXOpeningElement[369,374] selfClosing
              name: JSXIdentifier[370,371] name="a"
          right: Identifier[379,380] name="b"
  body[4]: VariableDeclaration[383,436] kind="const"
    declarations: VariableDeclarator[389,435]
      id: Identifier[389,396] name="awaited"
      init: ArrowFunctionExpression[399,435] async
        body: BlockStatement[411,435]
          body: ExpressionStatement[413,433]
            expression: BinaryExpression[413,432] operator="<"
              left: AwaitExpression[414,427]
                argument: JSXElement[421,426]
                  openingElement: JSXOpeningElement[421,426] selfClosing
                    name: JSXIdentifier[422,423] name="a"
              right: Identifier[431,432] name="b"
  body[5]: VariableDeclaration[437,495] kind="const"
    declarations: VariableDeclarator[443,494]
      id: Identifier[443,451] name="patterns"
      init: ArrayExpression[454,494]
        elements[0]: BinaryExpression[455,462] operator="<"
          left: Identifier[455,456] name="a"
          right: Literal[459,462] raw="/b/"
        elements[1]: BinaryExpression[464,473] operator="<"
          left: Identifier[464,465] name="a"
          right: MemberExpression[468,473]
            object: Literal[468,471] raw="/b/"
            property: Identifier[472,473] name="c"
        elements[2]: BinaryExpression[475,483] operator="<<"
          left: Identifier[475,476] name="a"
          right: Literal[480,483] raw="/b/"
        elements[3]: BinaryExpression[485,493] operator="<="
          left: Identifier[485,486] name="a"
          right: Literal[490,493] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
f((<a />)(b), new (<a />)(), (<a />)`x`, (<a />).b, (<a />)?.b, (<></>).c);
class Component extends(<a />){
  field = <a />;
}
const compared = [
  (<a />) < b,
  a < <b />,
  a < <></>,
  a + (<a />) < b,
  a + !(<a />) < b,
  typeof (<a />) < b,
  <a /> + b < c,
  -a.b(<a />) < c
];
const operated = [
  <a /> <= b,
  <a /> << b,
  <a /> > b,
  a ** <b />,
  a && <b />,
  <a /> || b
];
const awaited = async () => {
  await (<a />) < b;
};
const patterns = [a < /b/, a < /b/.c, a << /b/, a <= /b/];
```

## prints {"mode":"minify"}: code

```
f((<a/>)(b),new(<a/>),(<a/>)`x`,(<a/>).b,(<a/>)?.b,(<></>).c);class Component extends(<a/>){field=<a/>}const compared=[(<a/>)<b,a< <b/>,a< <></>,a+(<a/>)<b,a+!(<a/>)<b,typeof(<a/>)<b,<a/>+b<c,-a.b(<a/>)<c];const operated=[<a/><=b,<a/><<b,<a/>>b,a**<b/>,a&&<b/>,<a/>||b];const awaited=async()=>{await(<a/>)<b};const patterns=[a< /b/,a< /b/.c,a<</b/,a<=/b/];
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
f(
  (/*#__PURE__*/_jsx("a", {}))(b),
  new (/*#__PURE__*/_jsx("a", {}))(),
  (/*#__PURE__*/_jsx("a", {}))`x`,
  (/*#__PURE__*/_jsx("a", {})).b,
  (/*#__PURE__*/_jsx("a", {}))?.b,
  (/*#__PURE__*/_jsx(_Fragment, {})).c
);
class Component extends(/*#__PURE__*/_jsx("a", {})){
  field = /*#__PURE__*/_jsx("a", {});
}
const compared = [
  /*#__PURE__*/_jsx("a", {}) < b,
  a < /*#__PURE__*/_jsx("b", {}),
  a < /*#__PURE__*/_jsx(_Fragment, {}),
  a + /*#__PURE__*/_jsx("a", {}) < b,
  a + !/*#__PURE__*/_jsx("a", {}) < b,
  typeof /*#__PURE__*/_jsx("a", {}) < b,
  /*#__PURE__*/_jsx("a", {}) + b < c,
  -a.b(/*#__PURE__*/_jsx("a", {})) < c
];
const operated = [
  /*#__PURE__*/_jsx("a", {}) <= b,
  /*#__PURE__*/_jsx("a", {}) << b,
  /*#__PURE__*/_jsx("a", {}) > b,
  a ** /*#__PURE__*/_jsx("b", {}),
  a && /*#__PURE__*/_jsx("b", {}),
  /*#__PURE__*/_jsx("a", {}) || b
];
const awaited = async () => {
  await /*#__PURE__*/_jsx("a", {}) < b;
};
const patterns = [a < /b/, a < /b/.c, a << /b/, a <= /b/];
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
f((/*#__PURE__*/React.createElement("a",null))(b),new(/*#__PURE__*/React.createElement("a",null)),(/*#__PURE__*/React.createElement("a",null))`x`,(/*#__PURE__*/React.createElement("a",null)).b,(/*#__PURE__*/React.createElement("a",null))?.b,(/*#__PURE__*/React.createElement(React.Fragment,null)).c);class Component extends(/*#__PURE__*/React.createElement("a",null)){field=/*#__PURE__*/React.createElement("a",null)}const compared=[/*#__PURE__*/React.createElement("a",null)<b,a< /*#__PURE__*/React.createElement("b",null),a< /*#__PURE__*/React.createElement(React.Fragment,null),a+/*#__PURE__*/React.createElement("a",null)<b,a+!/*#__PURE__*/React.createElement("a",null)<b,typeof/*#__PURE__*/React.createElement("a",null)<b,/*#__PURE__*/React.createElement("a",null)+b<c,-a.b(/*#__PURE__*/React.createElement("a",null))<c];const operated=[/*#__PURE__*/React.createElement("a",null)<=b,/*#__PURE__*/React.createElement("a",null)<<b,/*#__PURE__*/React.createElement("a",null)>b,a**/*#__PURE__*/React.createElement("b",null),a&&/*#__PURE__*/React.createElement("b",null),/*#__PURE__*/React.createElement("a",null)||b];const awaited=async()=>{await/*#__PURE__*/React.createElement("a",null)<b};const patterns=[a< /b/,a< /b/.c,a<</b/,a<=/b/];
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";f((/*#__PURE__*/_jsxDEV("a",{},void 0,false))(b),new(/*#__PURE__*/_jsxDEV("a",{},void 0,false)),(/*#__PURE__*/_jsxDEV("a",{},void 0,false))`x`,(/*#__PURE__*/_jsxDEV("a",{},void 0,false)).b,(/*#__PURE__*/_jsxDEV("a",{},void 0,false))?.b,(/*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false)).c);class Component extends(/*#__PURE__*/_jsxDEV("a",{},void 0,false)){field=/*#__PURE__*/_jsxDEV("a",{},void 0,false)}const compared=[/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b,a< /*#__PURE__*/_jsxDEV("b",{},void 0,false),a< /*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false),a+/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b,a+!/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b,typeof/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b,/*#__PURE__*/_jsxDEV("a",{},void 0,false)+b<c,-a.b(/*#__PURE__*/_jsxDEV("a",{},void 0,false))<c];const operated=[/*#__PURE__*/_jsxDEV("a",{},void 0,false)<=b,/*#__PURE__*/_jsxDEV("a",{},void 0,false)<<b,/*#__PURE__*/_jsxDEV("a",{},void 0,false)>b,a**/*#__PURE__*/_jsxDEV("b",{},void 0,false),a&&/*#__PURE__*/_jsxDEV("b",{},void 0,false),/*#__PURE__*/_jsxDEV("a",{},void 0,false)||b];const awaited=async()=>{await/*#__PURE__*/_jsxDEV("a",{},void 0,false)<b};const patterns=[a< /b/,a< /b/.c,a<</b/,a<=/b/];
```
