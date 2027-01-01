## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,11] name="empty"
      init: JSXFragment[14,19]
        openingFragment: JSXOpeningFragment[14,16]
        closingFragment: JSXClosingFragment[16,19]
  body[1]: VariableDeclaration[21,56] kind="const"
    declarations: VariableDeclarator[27,55]
      id: Identifier[27,33] name="nested"
      init: JSXFragment[36,55]
        openingFragment: JSXOpeningFragment[36,38]
        children[0]: JSXElement[38,43]
          openingElement: JSXOpeningElement[38,43] selfClosing
            name: JSXIdentifier[39,40] name="a"
        children[1]: JSXFragment[43,52]
          openingFragment: JSXOpeningFragment[43,45]
          children: JSXText[45,49] value="text" raw="text"
          closingFragment: JSXClosingFragment[49,52]
        closingFragment: JSXClosingFragment[52,55]
  body[2]: VariableDeclaration[57,83] kind="const"
    declarations: VariableDeclarator[63,82]
      id: Identifier[63,69] name="spaced"
      init: JSXFragment[72,82]
        openingFragment: JSXOpeningFragment[72,75]
        children: JSXExpressionContainer[75,78]
          expression: Identifier[76,77] name="a"
        closingFragment: JSXClosingFragment[78,82]
```

## prints {"mode":"beautify"}: code

```
const empty = <></>;
const nested = (
  <>
    <a />
    <>text</>
  </>
);
const spaced = <>{a}</>;
```

## prints {"mode":"minify"}: code

```
const empty=<></>;const nested=<><a/><>text</></>;const spaced=<>{a}</>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import {
  Fragment as _Fragment,
  jsx as _jsx,
  jsxs as _jsxs
} from "react/jsx-runtime";
const empty = /*#__PURE__*/_jsx(_Fragment, {});
const nested =
  /*#__PURE__*/_jsxs(_Fragment, {
    children: [
      /*#__PURE__*/_jsx("a", {}),
      /*#__PURE__*/_jsx(_Fragment, { children: "text" })
    ],
  });
const spaced = /*#__PURE__*/_jsx(_Fragment, { children: a });
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const empty=/*#__PURE__*/React.createElement(React.Fragment,null);const nested=/*#__PURE__*/React.createElement(React.Fragment,null,/*#__PURE__*/React.createElement("a",null),/*#__PURE__*/React.createElement(React.Fragment,null,"text"));const spaced=/*#__PURE__*/React.createElement(React.Fragment,null,a);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{Fragment as _Fragment,jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const empty=/*#__PURE__*/_jsxDEV(_Fragment,{},void 0,false);const nested=/*#__PURE__*/_jsxDEV(_Fragment,{children:[/*#__PURE__*/_jsxDEV("a",{},void 0,false),/*#__PURE__*/_jsxDEV(_Fragment,{children:"text"},void 0,false)]},void 0,true);const spaced=/*#__PURE__*/_jsxDEV(_Fragment,{children:a},void 0,false);
```
