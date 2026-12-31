## parses: tree

```
Program[0,248] sourceType="module"
  body[0]: VariableDeclaration[0,58] kind="const"
    declarations: VariableDeclarator[6,57]
      id: Identifier[6,11] name="named"
      init: JSXElement[14,57]
        openingElement: JSXOpeningElement[14,17]
          name: JSXIdentifier[15,16] name="a"
        children: JSXText[17,53] value=" &<…Α€" raw="&nbsp;&amp;&lt;&hellip;&Alpha;&euro;"
        closingElement: JSXClosingElement[53,57]
          name: JSXIdentifier[55,56] name="a"
  body[1]: VariableDeclaration[59,101] kind="const"
    declarations: VariableDeclarator[65,100]
      id: Identifier[65,72] name="numbers"
      init: JSXElement[75,100]
        openingElement: JSXOpeningElement[75,78]
          name: JSXIdentifier[76,77] name="a"
        children: JSXText[78,96] value="ABA" raw="&#65;&#x42;&#0065;"
        closingElement: JSXClosingElement[96,100]
          name: JSXIdentifier[98,99] name="a"
  body[2]: VariableDeclaration[102,177] kind="const"
    declarations: VariableDeclarator[108,176]
      id: Identifier[108,112] name="kept"
      init: JSXElement[115,176]
        openingElement: JSXOpeningElement[115,118]
          name: JSXIdentifier[116,117] name="a"
        children: JSXText[118,172] value="& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;" raw="& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;"
        closingElement: JSXClosingElement[172,176]
          name: JSXIdentifier[174,175] name="a"
  body[3]: VariableDeclaration[178,247] kind="const"
    declarations: VariableDeclarator[184,246]
      id: Identifier[184,193] name="attribute"
      init: JSXElement[196,246]
        openingElement: JSXOpeningElement[196,246] selfClosing
          name: JSXIdentifier[197,198] name="a"
          attributes[0]: JSXAttribute[199,229]
            name: JSXIdentifier[199,200] name="b"
            value: Literal[201,229] value="\"'©&unknown;" raw="\"&quot;&#39;&copy;&unknown;\""
          attributes[1]: JSXAttribute[230,243]
            name: JSXIdentifier[230,231] name="c"
            value: Literal[232,243] value="&amp;" raw="'&amp;amp;'"
```

## prints {"mode":"beautify"}: code

```
const named = <a>&nbsp;&amp;&lt;&hellip;&Alpha;&euro;</a>;
const numbers = <a>&#65;&#x42;&#0065;</a>;
const kept = <a>& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;</a>;
const attribute = <a b='"&#39;&copy;&unknown;' c="&amp;amp;" />;
```

## prints {"mode":"minify"}: code

```
const named=<a>&nbsp;&amp;&lt;&hellip;&Alpha;&euro;</a>;const numbers=<a>&#65;&#x42;&#0065;</a>;const kept=<a>& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;</a>;const attribute=<a b='"&#39;&copy;&unknown;'c="&amp;amp;"/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
const named = /*#__PURE__*/_jsx("a", { children: " &<…Α€" });
const numbers = /*#__PURE__*/_jsx("a", { children: "ABA" });
const kept =
  /*#__PURE__*/_jsx("a", {
    children: "& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;",
  });
const attribute = /*#__PURE__*/_jsx("a", { b: "\"'©&unknown;", c: "&amp;" });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const named=/*#__PURE__*/React.createElement("a",null," &<…Α€");const numbers=/*#__PURE__*/React.createElement("a",null,"ABA");const kept=/*#__PURE__*/React.createElement("a",null,"& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;");const attribute=/*#__PURE__*/React.createElement("a",{b:"\"'©&unknown;",c:"&amp;"});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const named=/*#__PURE__*/_jsxDEV("a",{children:" &<…Α€"},void 0,false);const numbers=/*#__PURE__*/_jsxDEV("a",{children:"ABA"},void 0,false);const kept=/*#__PURE__*/_jsxDEV("a",{children:"& &; &unknown; &constructor; &#; &#x; &#xg; &amp &AMP;"},void 0,false);const attribute=/*#__PURE__*/_jsxDEV("a",{b:"\"'©&unknown;",c:"&amp;"},void 0,false);
```
