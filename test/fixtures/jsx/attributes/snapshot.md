## parses: tree

```
Program[0,356] sourceType="module"
  body[0]: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,11] name="plain"
      init: JSXElement[14,29]
        openingElement: JSXOpeningElement[14,29] selfClosing
          name: JSXIdentifier[15,16] name="a"
          attributes[0]: JSXAttribute[17,18]
            name: JSXIdentifier[17,18] name="b"
          attributes[1]: JSXAttribute[19,22]
            name: JSXIdentifier[19,22] name="c-d"
          attributes[2]: JSXAttribute[23,26]
            name: JSXNamespacedName[23,26]
              namespace: JSXIdentifier[23,24] name="e"
              name: JSXIdentifier[25,26] name="f"
  body[1]: VariableDeclaration[31,86] kind="const"
    declarations: VariableDeclarator[37,85]
      id: Identifier[37,44] name="strings"
      init: JSXElement[47,85]
        openingElement: JSXOpeningElement[47,85] selfClosing
          name: JSXIdentifier[48,49] name="a"
          attributes[0]: JSXAttribute[50,55]
            name: JSXIdentifier[50,51] name="b"
            value: Literal[52,55] value="c" raw="\"c\""
          attributes[1]: JSXAttribute[56,61]
            name: JSXIdentifier[56,57] name="d"
            value: Literal[58,61] value="e" raw="'e'"
          attributes[2]: JSXAttribute[62,67]
            name: JSXIdentifier[62,63] name="f"
            value: Literal[64,67] value="'" raw="\"'\""
          attributes[3]: JSXAttribute[68,73]
            name: JSXIdentifier[68,69] name="g"
            value: Literal[70,73] value="\"" raw="'\"'"
          attributes[4]: JSXAttribute[74,78]
            name: JSXIdentifier[74,75] name="h"
            value: Literal[76,78] raw="\"\""
          attributes[5]: JSXAttribute[78,82]
            name: JSXIdentifier[78,79] name="i"
            value: Literal[80,82] raw="''"
  body[2]: VariableDeclaration[87,154] kind="const"
    declarations: VariableDeclarator[93,153]
      id: Identifier[93,99] name="values"
      init: JSXElement[102,153]
        openingElement: JSXOpeningElement[102,153] selfClosing
          name: JSXIdentifier[103,104] name="a"
          attributes[0]: JSXAttribute[105,110]
            name: JSXIdentifier[105,106] name="b"
            value: JSXExpressionContainer[107,110]
              expression: Identifier[108,109] name="c"
          attributes[1]: JSXAttribute[111,123]
            name: JSXIdentifier[111,112] name="d"
            value: JSXExpressionContainer[113,123]
              expression: ObjectExpression[114,122]
                properties: Property[116,120] kind="init"
                  key: Identifier[116,117] name="e"
                  value: Literal[119,120] value=1 raw="1"
          attributes[2]: JSXAttribute[124,150]
            name: JSXIdentifier[124,125] name="f"
            value: JSXExpressionContainer[126,150]
              expression: ArrowFunctionExpression[127,149]
                body: BlockStatement[133,149]
                  body: ReturnStatement[135,147]
                    argument: JSXElement[142,147]
                      openingElement: JSXOpeningElement[142,147] selfClosing
                        name: JSXIdentifier[143,144] name="g"
  body[3]: VariableDeclaration[155,205] kind="const"
    declarations: VariableDeclarator[161,204]
      id: Identifier[161,169] name="elements"
      init: JSXElement[172,204]
        openingElement: JSXOpeningElement[172,204] selfClosing
          name: JSXIdentifier[173,174] name="a"
          attributes[0]: JSXAttribute[175,182]
            name: JSXIdentifier[175,176] name="b"
            value: JSXElement[177,182]
              openingElement: JSXOpeningElement[177,182] selfClosing
                name: JSXIdentifier[178,179] name="c"
          attributes[1]: JSXAttribute[183,190]
            name: JSXIdentifier[183,184] name="d"
            value: JSXFragment[185,190]
              openingFragment: JSXOpeningFragment[185,187]
              closingFragment: JSXClosingFragment[187,190]
          attributes[2]: JSXAttribute[191,201]
            name: JSXIdentifier[191,192] name="e"
            value: JSXElement[193,201]
              openingElement: JSXOpeningElement[193,196]
                name: JSXIdentifier[194,195] name="f"
              children: JSXText[196,197] value="g" raw="g"
              closingElement: JSXClosingElement[197,201]
                name: JSXIdentifier[199,200] name="f"
  body[4]: VariableDeclaration[206,263] kind="const"
    declarations: VariableDeclarator[212,262]
      id: Identifier[212,218] name="spread"
      init: JSXElement[221,262]
        openingElement: JSXOpeningElement[221,262] selfClosing
          name: JSXIdentifier[222,223] name="a"
          attributes[0]: JSXSpreadAttribute[224,230]
            argument: Identifier[228,229] name="b"
          attributes[1]: JSXAttribute[231,232]
            name: JSXIdentifier[231,232] name="c"
          attributes[2]: JSXSpreadAttribute[233,249]
            argument: ObjectExpression[237,248]
              properties[0]: Property[239,240] shorthand kind="init"
                key: Identifier[239,240] name="d"
                value: Identifier[239,240] name="d"
              properties[1]: SpreadElement[242,246]
                argument: Identifier[245,246] name="e"
          attributes[3]: JSXSpreadAttribute[250,259]
            argument: Identifier[256,257] name="f"
  body[5]: VariableDeclaration[264,304] kind="const"
    declarations: VariableDeclarator[270,303]
      id: Identifier[270,278] name="assigned"
      init: JSXElement[281,303]
        openingElement: JSXOpeningElement[281,303] selfClosing
          name: JSXIdentifier[282,283] name="a"
          attributes[0]: JSXAttribute[284,291]
            name: JSXIdentifier[284,285] name="b"
            value: Literal[288,291] value="c" raw="\"c\""
          attributes[1]: JSXAttribute[292,300]
            name: JSXIdentifier[292,293] name="d"
            value: JSXExpressionContainer[297,300]
              expression: Identifier[298,299] name="e"
  body[6]: VariableDeclaration[305,355] kind="const"
    declarations: VariableDeclarator[311,354]
      id: Identifier[311,318] name="escapes"
      init: JSXElement[321,354]
        openingElement: JSXOpeningElement[321,354] selfClosing
          name: JSXIdentifier[322,323] name="a"
          attributes[0]: JSXAttribute[324,330]
            name: JSXIdentifier[324,325] name="b"
            value: Literal[326,330] value="\\n" raw="\"\\n\""
          attributes[1]: JSXAttribute[331,336]
            name: JSXIdentifier[331,332] name="c"
            value: Literal[333,336] value="\\" raw="'\\'"
          attributes[2]: JSXAttribute[337,351]
            name: JSXIdentifier[337,338] name="d"
            value: Literal[339,351] value="line\nbreak" raw="\"line\nbreak\""
```

## prints {"mode":"beautify"}: code

```
const plain = <a b c-d e:f />;
const strings = <a b="c" d="e" f="'" g='"' h="" i="" />;
const values = <a b={c} d={{ e: 1 }} f={() => <g />} />;
const elements = <a b=<c /> d=<></> e=<f>g</f> />;
const spread = <a {...b} c {...{ d: d, ...e }} {...f} />;
const assigned = <a b="c" d={e} />;
const escapes = (
  <a
    b="\n"
    c="\"
    d="line
break"
  />
);
```

## prints {"mode":"minify"}: code

```
const plain=<a b c-d e:f/>;const strings=<a b="c"d="e"f="'"g='"'h=""i=""/>;const values=<a b={c}d={{e:1}}f={()=><g/>}/>;const elements=<a b=<c/>d=<></>e=<f>g</f>/>;const spread=<a{...b}c{...{d:d,...e}}{...f}/>;const assigned=<a b="c"d={e}/>;const escapes=<a b="\n"c="\"d="line
break"/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
const plain = /*#__PURE__*/_jsx("a", { b: true, "c-d": true, "e:f": true });
const strings =
  /*#__PURE__*/_jsx("a", { b: "c", d: "e", f: "'", g: '"', h: "", i: "" });
const values =
  /*#__PURE__*/_jsx("a", {
    b: c,
    d: { e: 1 },
    f: () => /*#__PURE__*/_jsx("g", {}),
  });
const elements =
  /*#__PURE__*/_jsx("a", {
    b: /*#__PURE__*/_jsx("c", {}),
    d: /*#__PURE__*/_jsx(_Fragment, {}),
    e: /*#__PURE__*/_jsx("f", { children: "g" }),
  });
const spread = /*#__PURE__*/_jsx("a", { ...b, c: true, d: d, ...e, ...f });
const assigned = /*#__PURE__*/_jsx("a", { b: "c", d: e });
const escapes = /*#__PURE__*/_jsx("a", { b: "\\n", c: "\\", d: "line\nbreak" });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const plain=/*#__PURE__*/React.createElement("a",{b:true,"c-d":true,"e:f":true});const strings=/*#__PURE__*/React.createElement("a",{b:"c",d:"e",f:"'",g:'"',h:"",i:""});const values=/*#__PURE__*/React.createElement("a",{b:c,d:{e:1},f:()=>/*#__PURE__*/React.createElement("g",null)});const elements=/*#__PURE__*/React.createElement("a",{b:/*#__PURE__*/React.createElement("c",null),d:/*#__PURE__*/React.createElement(React.Fragment,null),e:/*#__PURE__*/React.createElement("f",null,"g")});const spread=/*#__PURE__*/React.createElement("a",{...b,c:true,d:d,...e,...f});const assigned=/*#__PURE__*/React.createElement("a",{b:"c",d:e});const escapes=/*#__PURE__*/React.createElement("a",{b:"\\n",c:"\\",d:"line\nbreak"});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV,Fragment as _Fragment}from"react/jsx-dev-runtime";const plain=/*#__PURE__*/_jsxDEV("a",{b:true,"c-d":true,"e:f":true},void 0,false);const strings=/*#__PURE__*/_jsxDEV("a",{b:"c",d:"e",f:"'",g:'"',h:"",i:""},void 0,false);const values=/*#__PURE__*/_jsxDEV("a",{b:c,d:{e:1},f:()=>/*#__PURE__*/_jsxDEV("g",{},void 0,false)},void 0,false);const elements=/*#__PURE__*/_jsxDEV("a",{b:/*#__PURE__*/_jsxDEV("c",{},void 0,false),d:/*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false),e:/*#__PURE__*/_jsxDEV("f",{children:"g"},void 0,false)},void 0,false);const spread=/*#__PURE__*/_jsxDEV("a",{...b,c:true,d:d,...e,...f},void 0,false);const assigned=/*#__PURE__*/_jsxDEV("a",{b:"c",d:e},void 0,false);const escapes=/*#__PURE__*/_jsxDEV("a",{b:"\\n",c:"\\",d:"line\nbreak"},void 0,false);
```
