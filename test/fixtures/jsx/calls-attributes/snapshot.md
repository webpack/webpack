## parses: tree

```
Program[0,242] sourceType="module"
  body[0]: VariableDeclaration[0,44] kind="const"
    declarations: VariableDeclarator[6,43]
      id: Identifier[6,11] name="names"
      init: JSXElement[14,43]
        openingElement: JSXOpeningElement[14,43] selfClosing
          name: JSXIdentifier[15,16] name="a"
          attributes[0]: JSXAttribute[17,18]
            name: JSXIdentifier[17,18] name="b"
          attributes[1]: JSXAttribute[19,22]
            name: JSXIdentifier[19,22] name="c-d"
          attributes[2]: JSXAttribute[23,32]
            name: JSXIdentifier[23,28] name="class"
            value: Literal[29,32] value="e" raw="\"e\""
          attributes[3]: JSXAttribute[33,40]
            name: JSXNamespacedName[33,36]
              namespace: JSXIdentifier[33,34] name="e"
              name: JSXIdentifier[35,36] name="f"
            value: Literal[37,40] value="g" raw="\"g\""
  body[1]: VariableDeclaration[45,110] kind="const"
    declarations: VariableDeclarator[51,109]
      id: Identifier[51,58] name="strings"
      init: JSXElement[61,109]
        openingElement: JSXOpeningElement[61,109] selfClosing
          name: JSXIdentifier[62,63] name="a"
          attributes[0]: JSXAttribute[64,72]
            name: JSXIdentifier[64,65] name="b"
            value: Literal[66,72] value="it's" raw="\"it's\""
          attributes[1]: JSXAttribute[73,78]
            name: JSXIdentifier[73,74] name="c"
            value: Literal[75,78] value="\"" raw="'\"'"
          attributes[2]: JSXAttribute[79,94]
            name: JSXIdentifier[79,80] name="d"
            value: Literal[81,94] value="\"&" raw="\"&quot;&amp;\""
          attributes[3]: JSXAttribute[95,101]
            name: JSXIdentifier[95,96] name="e"
            value: Literal[97,101] value="\\n" raw="\"\\n\""
          attributes[4]: JSXAttribute[102,106]
            name: JSXIdentifier[102,103] name="f"
            value: Literal[104,106] raw="\"\""
  body[2]: VariableDeclaration[111,171] kind="const"
    declarations: VariableDeclarator[117,170]
      id: Identifier[117,122] name="lines"
      init: JSXElement[128,168]
        openingElement: JSXOpeningElement[128,168] selfClosing
          name: JSXIdentifier[129,130] name="a"
          attributes: JSXAttribute[133,164]
            name: JSXIdentifier[133,134] name="b"
            value: Literal[135,164] value="first\n\t\t\tsecond & third" raw="\"first\n\t\t\tsecond &amp; third\""
  body[3]: VariableDeclaration[172,241] kind="const"
    declarations: VariableDeclarator[178,240]
      id: Identifier[178,184] name="values"
      init: JSXElement[187,240]
        openingElement: JSXOpeningElement[187,240] selfClosing
          name: JSXIdentifier[188,189] name="a"
          attributes[0]: JSXAttribute[190,197]
            name: JSXIdentifier[190,191] name="b"
            value: JSXExpressionContainer[192,197]
              expression: Literal[193,196] value="c" raw="\"c\""
          attributes[1]: JSXAttribute[198,210]
            name: JSXIdentifier[198,199] name="d"
            value: JSXExpressionContainer[200,210]
              expression: ObjectExpression[201,209]
                properties: Property[203,207] kind="init"
                  key: Identifier[203,204] name="e"
                  value: Literal[206,207] value=1 raw="1"
          attributes[2]: JSXAttribute[211,221]
            name: JSXIdentifier[211,212] name="f"
            value: JSXExpressionContainer[213,221]
              expression: SequenceExpression[215,219]
                expressions[0]: Identifier[215,216] name="g"
                expressions[1]: Identifier[218,219] name="h"
          attributes[3]: JSXAttribute[222,237]
            name: JSXIdentifier[222,223] name="i"
            value: JSXExpressionContainer[224,237]
              expression: Identifier[235,236] name="j"
```

## prints {"mode":"beautify"}: code

```
const names = <a b c-d class="e" e:f="g" />;
const strings = <a b="it's" c='"' d='"&amp;' e="\n" f="" />;
const lines = (
  <a
    b="first
			second &amp; third"
  />
);
const values = <a b={"c"} d={{ e: 1 }} f={(g, h)} i={j} />;
```

## prints {"mode":"minify"}: code

```
const names=<a b c-d class="e"e:f="g"/>;const strings=<a b="it's"c='"'d='"&amp;'e="\n"f=""/>;const lines=<a b="first
			second &amp; third"/>;const values=<a b={"c"}d={{e:1}}f={(g,h)}i={j}/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const names =
  /*#__PURE__*/_jsx("a", { b: true, "c-d": true, class: "e", "e:f": "g" });
const strings =
  /*#__PURE__*/_jsx("a", { b: "it's", c: '"', d: '"&', e: "\\n", f: "" });
const lines = /*#__PURE__*/_jsx("a", { b: "first second & third" });
const values = /*#__PURE__*/_jsx("a", { b: "c", d: { e: 1 }, f: (g, h), i: j });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const names=/*#__PURE__*/React.createElement("a",{b:true,"c-d":true,class:"e","e:f":"g"});const strings=/*#__PURE__*/React.createElement("a",{b:"it's",c:'"',d:'"&',e:"\\n",f:""});const lines=/*#__PURE__*/React.createElement("a",{b:"first second & third"});const values=/*#__PURE__*/React.createElement("a",{b:"c",d:{e:1},f:(g,h),i:j});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const names=/*#__PURE__*/_jsxDEV("a",{b:true,"c-d":true,class:"e","e:f":"g"},void 0,false);const strings=/*#__PURE__*/_jsxDEV("a",{b:"it's",c:'"',d:'"&',e:"\\n",f:""},void 0,false);const lines=/*#__PURE__*/_jsxDEV("a",{b:"first second & third"},void 0,false);const values=/*#__PURE__*/_jsxDEV("a",{b:"c",d:{e:1},f:(g,h),i:j},void 0,false);
```
