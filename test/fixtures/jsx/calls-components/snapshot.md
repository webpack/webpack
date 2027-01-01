## parses: tree

```
Program[0,389] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,60]
      id: Identifier[6,10] name="tags"
      init: ArrayExpression[13,60]
        elements[0]: JSXElement[14,19]
          openingElement: JSXOpeningElement[14,19] selfClosing
            name: JSXIdentifier[15,16] name="a"
        elements[1]: JSXElement[21,28]
          openingElement: JSXOpeningElement[21,28] selfClosing
            name: JSXIdentifier[22,25] name="a-b"
        elements[2]: JSXElement[30,35]
          openingElement: JSXOpeningElement[30,35] selfClosing
            name: JSXIdentifier[31,32] name="A"
        elements[3]: JSXElement[37,43]
          openingElement: JSXOpeningElement[37,43] selfClosing
            name: JSXIdentifier[38,40] name="_a"
        elements[4]: JSXElement[45,51]
          openingElement: JSXOpeningElement[45,51] selfClosing
            name: JSXIdentifier[46,48] name="$a"
        elements[5]: JSXElement[53,59]
          openingElement: JSXOpeningElement[53,59] selfClosing
            name: JSXIdentifier[54,56] name="éa"
  body[1]: VariableDeclaration[62,124] kind="const"
    declarations: VariableDeclarator[68,123]
      id: Identifier[68,75] name="members"
      init: ArrayExpression[78,123]
        elements[0]: JSXElement[79,86]
          openingElement: JSXOpeningElement[79,86] selfClosing
            name: JSXMemberExpression[80,83]
              object: JSXIdentifier[80,81] name="a"
              property: JSXIdentifier[82,83] name="b"
        elements[1]: JSXElement[88,97]
          openingElement: JSXOpeningElement[88,97] selfClosing
            name: JSXMemberExpression[89,94]
              object: JSXMemberExpression[89,92]
                object: JSXIdentifier[89,90] name="A"
                property: JSXIdentifier[91,92] name="b"
              property: JSXIdentifier[93,94] name="c"
        elements[2]: JSXElement[99,111]
          openingElement: JSXOpeningElement[99,111] selfClosing
            name: JSXMemberExpression[100,108]
              object: JSXMemberExpression[100,106]
                object: JSXIdentifier[100,104] name="this"
                property: JSXIdentifier[105,106] name="a"
              property: JSXIdentifier[107,108] name="b"
        elements[3]: JSXElement[113,122]
          openingElement: JSXOpeningElement[113,122] selfClosing
            name: JSXMemberExpression[114,119]
              object: JSXIdentifier[114,115] name="A"
              property: JSXIdentifier[116,119] name="b-c"
  body[2]: VariableDeclaration[125,153] kind="const"
    declarations: VariableDeclarator[131,152]
      id: Identifier[131,135] name="self"
      init: ArrowFunctionExpression[138,152] expression
        body: JSXElement[144,152]
          openingElement: JSXOpeningElement[144,152] selfClosing
            name: JSXIdentifier[145,149] name="this"
  body[3]: VariableDeclaration[154,229] kind="const"
    declarations: VariableDeclarator[160,228]
      id: Identifier[160,166] name="nested"
      init: JSXElement[169,228]
        openingElement: JSXOpeningElement[169,228] selfClosing
          name: JSXIdentifier[170,171] name="A"
          attributes[0]: JSXAttribute[172,181]
            name: JSXIdentifier[172,173] name="b"
            value: JSXExpressionContainer[174,181]
              expression: JSXElement[175,180]
                openingElement: JSXOpeningElement[175,180] selfClosing
                  name: JSXIdentifier[176,177] name="c"
          attributes[1]: JSXAttribute[182,189]
            name: JSXIdentifier[182,183] name="d"
            value: JSXElement[184,189]
              openingElement: JSXOpeningElement[184,189] selfClosing
                name: JSXIdentifier[185,186] name="e"
          attributes[2]: JSXAttribute[190,225]
            name: JSXIdentifier[190,191] name="f"
            value: JSXExpressionContainer[192,225]
              expression: ArrowFunctionExpression[193,224] expression
                body: JSXElement[199,224]
                  openingElement: JSXOpeningElement[199,202]
                    name: JSXIdentifier[200,201] name="g"
                  children: JSXExpressionContainer[202,220]
                    expression: ConditionalExpression[203,219]
                      test: Identifier[203,204] name="h"
                      consequent: JSXElement[207,212]
                        openingElement: JSXOpeningElement[207,212] selfClosing
                          name: JSXIdentifier[208,209] name="i"
                      alternate: Literal[215,219] raw="null"
                  closingElement: JSXClosingElement[220,224]
                    name: JSXIdentifier[222,223] name="g"
  body[4]: VariableDeclaration[230,308] kind="const"
    declarations: VariableDeclarator[236,307]
      id: Identifier[236,240] name="read"
      init: ArrayExpression[243,307]
        elements[0]: MemberExpression[244,253]
          object: JSXElement[245,250]
            openingElement: JSXOpeningElement[245,250] selfClosing
              name: JSXIdentifier[246,247] name="a"
          property: Identifier[252,253] name="b"
        elements[1]: CallExpression[255,267]
          callee: MemberExpression[255,264]
            object: JSXElement[256,261]
              openingElement: JSXOpeningElement[256,261] selfClosing
                name: JSXIdentifier[257,258] name="a"
            property: Identifier[263,264] name="b"
          arguments: Identifier[265,266] name="c"
        elements[2]: CallExpression[269,279]
          callee: JSXElement[270,275]
            openingElement: JSXOpeningElement[270,275] selfClosing
              name: JSXIdentifier[271,272] name="a"
          arguments: Identifier[277,278] name="b"
        elements[3]: TaggedTemplateExpression[281,291]
          tag: JSXElement[282,287]
            openingElement: JSXOpeningElement[282,287] selfClosing
              name: JSXIdentifier[283,284] name="a"
          quasi: TemplateLiteral[288,291]
            quasis: TemplateElement[289,290] value={"raw":"b","cooked":"b"} tail
        elements[4]: ChainExpression[293,306]
          expression: CallExpression[293,306]
            callee: MemberExpression[293,303] optional
              object: JSXElement[294,299]
                openingElement: JSXOpeningElement[294,299] selfClosing
                  name: JSXIdentifier[295,296] name="a"
              property: Identifier[302,303] name="b"
            arguments: Identifier[304,305] name="c"
  body[5]: VariableDeclaration[309,388] kind="const"
    declarations: VariableDeclarator[315,387]
      id: Identifier[315,323] name="operands"
      init: ArrayExpression[326,387]
        elements[0]: NewExpression[327,340]
          callee: JSXElement[332,337]
            openingElement: JSXOpeningElement[332,337] selfClosing
              name: JSXIdentifier[333,334] name="A"
        elements[1]: UnaryExpression[342,350] prefix operator="!"
          argument: JSXElement[344,349]
            openingElement: JSXOpeningElement[344,349] selfClosing
              name: JSXIdentifier[345,346] name="a"
        elements[2]: BinaryExpression[352,361] operator="/"
          left: Literal[352,353] value=1 raw="1"
          right: JSXElement[356,361]
            openingElement: JSXOpeningElement[356,361] selfClosing
              name: JSXIdentifier[357,358] name="a"
        elements[3]: BinaryExpression[363,372] operator="<"
          left: Identifier[363,364] name="a"
          right: JSXElement[367,372]
            openingElement: JSXOpeningElement[367,372] selfClosing
              name: JSXIdentifier[368,369] name="b"
        elements[4]: LogicalExpression[374,386] operator="||"
          left: JSXElement[375,380]
            openingElement: JSXOpeningElement[375,380] selfClosing
              name: JSXIdentifier[376,377] name="a"
          right: Identifier[385,386] name="b"
```

## prints {"mode":"beautify"}: code

```
const tags = [<a />, <a-b />, <A />, <_a />, <$a />, <éa />];
const members = [<a.b />, <A.b.c />, <this.a.b />, <A.b-c />];
const self = () => <this />;
const nested = <A b={<c />} d=<e /> f={() => <g>{h ? <i /> : null}</g>} />;
const read = [(<a />).b, (<a />).b(c), (<a />)(b), (<a />)`b`, (<a />)?.b(c)];
const operands = [new (<A />)(), !<a />, 1 / <a />, a < <b />, <a /> || b];
```

## prints {"mode":"minify"}: code

```
const tags=[<a/>,<a-b/>,<A/>,<_a/>,<$a/>,<éa/>];const members=[<a.b/>,<A.b.c/>,<this.a.b/>,<A.b-c/>];const self=()=><this/>;const nested=<A b={<c/>}d=<e/>f={()=><g>{h?<i/>:null}</g>}/>;const read=[(<a/>).b,(<a/>).b(c),(<a/>)(b),(<a/>)`b`,(<a/>)?.b(c)];const operands=[new(<A/>),!<a/>,1/<a/>,a< <b/>,<a/>||b];
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const tags = [
  /*#__PURE__*/_jsx("a", {}),
  /*#__PURE__*/_jsx("a-b", {}),
  /*#__PURE__*/_jsx(A, {}),
  /*#__PURE__*/_jsx(_a, {}),
  /*#__PURE__*/_jsx($a, {}),
  /*#__PURE__*/_jsx(éa, {})
];
const members = [
  /*#__PURE__*/_jsx(a.b, {}),
  /*#__PURE__*/_jsx(A.b.c, {}),
  /*#__PURE__*/_jsx(this.a.b, {}),
  /*#__PURE__*/_jsx(A["b-c"], {})
];
const self = () => /*#__PURE__*/_jsx(this, {});
const nested =
  /*#__PURE__*/_jsx(A, {
    b: /*#__PURE__*/_jsx("c", {}),
    d: /*#__PURE__*/_jsx("e", {}),
    f: () => /*#__PURE__*/_jsx("g", {
      children: h ? /*#__PURE__*/_jsx("i", {}) : null,
    }),
  });
const read = [
  (/*#__PURE__*/_jsx("a", {})).b,
  (/*#__PURE__*/_jsx("a", {})).b(c),
  (/*#__PURE__*/_jsx("a", {}))(b),
  (/*#__PURE__*/_jsx("a", {}))`b`,
  (/*#__PURE__*/_jsx("a", {}))?.b(c)
];
const operands = [
  new (/*#__PURE__*/_jsx(A, {}))(),
  !/*#__PURE__*/_jsx("a", {}),
  1 / /*#__PURE__*/_jsx("a", {}),
  a < /*#__PURE__*/_jsx("b", {}),
  /*#__PURE__*/_jsx("a", {}) || b
];
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const tags=[/*#__PURE__*/React.createElement("a",null),/*#__PURE__*/React.createElement("a-b",null),/*#__PURE__*/React.createElement(A,null),/*#__PURE__*/React.createElement(_a,null),/*#__PURE__*/React.createElement($a,null),/*#__PURE__*/React.createElement(éa,null)];const members=[/*#__PURE__*/React.createElement(a.b,null),/*#__PURE__*/React.createElement(A.b.c,null),/*#__PURE__*/React.createElement(this.a.b,null),/*#__PURE__*/React.createElement(A["b-c"],null)];const self=()=>/*#__PURE__*/React.createElement(this,null);const nested=/*#__PURE__*/React.createElement(A,{b:/*#__PURE__*/React.createElement("c",null),d:/*#__PURE__*/React.createElement("e",null),f:()=>/*#__PURE__*/React.createElement("g",null,h?/*#__PURE__*/React.createElement("i",null):null)});const read=[(/*#__PURE__*/React.createElement("a",null)).b,(/*#__PURE__*/React.createElement("a",null)).b(c),(/*#__PURE__*/React.createElement("a",null))(b),(/*#__PURE__*/React.createElement("a",null))`b`,(/*#__PURE__*/React.createElement("a",null))?.b(c)];const operands=[new(/*#__PURE__*/React.createElement(A,null)),!/*#__PURE__*/React.createElement("a",null),1/ /*#__PURE__*/React.createElement("a",null),a< /*#__PURE__*/React.createElement("b",null),/*#__PURE__*/React.createElement("a",null)||b];
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const tags=[/*#__PURE__*/_jsxDEV("a",{},void 0,false),/*#__PURE__*/_jsxDEV("a-b",{},void 0,false),/*#__PURE__*/_jsxDEV(A,{},void 0,false),/*#__PURE__*/_jsxDEV(_a,{},void 0,false),/*#__PURE__*/_jsxDEV($a,{},void 0,false),/*#__PURE__*/_jsxDEV(éa,{},void 0,false)];const members=[/*#__PURE__*/_jsxDEV(a.b,{},void 0,false),/*#__PURE__*/_jsxDEV(A.b.c,{},void 0,false),/*#__PURE__*/_jsxDEV(this.a.b,{},void 0,false),/*#__PURE__*/_jsxDEV(A["b-c"],{},void 0,false)];const self=()=>/*#__PURE__*/_jsxDEV(this,{},void 0,false);const nested=/*#__PURE__*/_jsxDEV(A,{b:/*#__PURE__*/_jsxDEV("c",{},void 0,false),d:/*#__PURE__*/_jsxDEV("e",{},void 0,false),f:()=>/*#__PURE__*/_jsxDEV("g",{children:h?/*#__PURE__*/_jsxDEV("i",{},void 0,false):null},void 0,false)},void 0,false);const read=[(/*#__PURE__*/_jsxDEV("a",{},void 0,false)).b,(/*#__PURE__*/_jsxDEV("a",{},void 0,false)).b(c),(/*#__PURE__*/_jsxDEV("a",{},void 0,false))(b),(/*#__PURE__*/_jsxDEV("a",{},void 0,false))`b`,(/*#__PURE__*/_jsxDEV("a",{},void 0,false))?.b(c)];const operands=[new(/*#__PURE__*/_jsxDEV(A,{},void 0,false)),!/*#__PURE__*/_jsxDEV("a",{},void 0,false),1/ /*#__PURE__*/_jsxDEV("a",{},void 0,false),a< /*#__PURE__*/_jsxDEV("b",{},void 0,false),/*#__PURE__*/_jsxDEV("a",{},void 0,false)||b];
```
