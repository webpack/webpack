## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: ImportDeclaration[0,49]
    specifiers[0]: ImportSpecifier[9,18]
      imported: Identifier[9,18] name="Component"
      local: Identifier[9,18] name="Component"
    specifiers[1]: ImportSpecifier[20,26]
      imported: Identifier[20,26] name="unused"
      local: Identifier[20,26] name="unused"
    specifiers[2]: ImportSpecifier[28,32]
      imported: Identifier[28,32] name="item"
      local: Identifier[28,32] name="item"
    source: Literal[40,48] value="module" raw="\"module\""
  body[1]: VariableDeclaration[50,118] kind="const"
    declarations: VariableDeclarator[56,117]
      id: Identifier[56,61] name="local"
      init: JSXElement[64,117]
        openingElement: JSXOpeningElement[64,87]
          name: JSXIdentifier[65,74] name="Component"
          attributes: JSXAttribute[75,86]
            name: JSXIdentifier[75,79] name="item"
            value: JSXExpressionContainer[80,86]
              expression: Identifier[81,85] name="item"
        children: JSXElement[87,105]
          openingElement: JSXOpeningElement[87,105] selfClosing
            name: JSXMemberExpression[88,102]
              object: JSXIdentifier[88,97] name="Component"
              property: JSXIdentifier[98,102] name="Part"
        closingElement: JSXClosingElement[105,117]
          name: JSXIdentifier[107,116] name="Component"
  body[2]: VariableDeclaration[119,191] kind="const"
    declarations: VariableDeclarator[125,190]
      id: Identifier[125,129] name="page"
      init: JSXElement[132,190]
        openingElement: JSXOpeningElement[132,138]
          name: JSXIdentifier[133,137] name="item"
        children[0]: JSXElement[138,151]
          openingElement: JSXOpeningElement[138,151] selfClosing
            name: JSXIdentifier[139,148] name="item-list"
        children[1]: JSXElement[151,164]
          openingElement: JSXOpeningElement[151,164] selfClosing
            name: JSXNamespacedName[152,161]
              namespace: JSXIdentifier[152,156] name="item"
              name: JSXIdentifier[157,161] name="part"
        children[2]: JSXElement[164,183]
          openingElement: JSXOpeningElement[164,183] selfClosing
            name: JSXMemberExpression[165,180]
              object: JSXIdentifier[165,175] name="unresolved"
              property: JSXIdentifier[176,180] name="part"
        closingElement: JSXClosingElement[183,190]
          name: JSXIdentifier[185,189] name="item"
  body[3]: VariableDeclaration[192,222] kind="const"
    declarations: VariableDeclarator[198,221]
      id: Identifier[198,204] name="global"
      init: JSXElement[207,221]
        openingElement: JSXOpeningElement[207,221] selfClosing
          name: JSXIdentifier[208,218] name="Unresolved"
  body[4]: FunctionDeclaration[223,276]
    id: Identifier[232,238] name="shadow"
    params: Identifier[239,248] name="Component"
    body: BlockStatement[250,276]
      body: ReturnStatement[253,274]
        argument: JSXElement[260,273]
          openingElement: JSXOpeningElement[260,273] selfClosing
            name: JSXIdentifier[261,270] name="Component"
```

## prints {"mode":"beautify"}: code

```
import { Component, unused, item } from "module";
const local = (
  <Component item={item}>
    <Component.Part />
  </Component>
);
const page = (
  <item>
    <item-list />
    <item:part />
    <unresolved.part />
  </item>
);
const global = <Unresolved />;
function shadow(Component) {
  return <Component />;
}
```

## prints {"mode":"minify"}: code

```
import{Component,unused,item}from"module";const local=<Component item={item}><Component.Part/></Component>;const page=<item><item-list/><item:part/><unresolved.part/></item>;const global=<Unresolved/>;function shadow(Component){return<Component/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { Component, unused, item } from "module";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const local =
  /*#__PURE__*/_jsx(Component, {
    item: item,
    children: /*#__PURE__*/_jsx(Component.Part, {}),
  });
const page =
  /*#__PURE__*/_jsxs("item", {
    children: [
      /*#__PURE__*/_jsx("item-list", {}),
      /*#__PURE__*/_jsx("item:part", {}),
      /*#__PURE__*/_jsx(unresolved.part, {})
    ],
  });
const global = /*#__PURE__*/_jsx(Unresolved, {});
function shadow(Component) {
  return /*#__PURE__*/_jsx(Component, {});
}
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
import{Component,unused,item}from"module";const local=/*#__PURE__*/React.createElement(Component,{item:item},/*#__PURE__*/React.createElement(Component.Part,null));const page=/*#__PURE__*/React.createElement("item",null,/*#__PURE__*/React.createElement("item-list",null),/*#__PURE__*/React.createElement("item:part",null),/*#__PURE__*/React.createElement(unresolved.part,null));const global=/*#__PURE__*/React.createElement(Unresolved,null);function shadow(Component){return/*#__PURE__*/React.createElement(Component,null)}
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{Component,unused,item}from"module";import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";const local=/*#__PURE__*/_jsxDEV(Component,{item:item,children:/*#__PURE__*/_jsxDEV(Component.Part,{},void 0,false)},void 0,false);const page=/*#__PURE__*/_jsxDEV("item",{children:[/*#__PURE__*/_jsxDEV("item-list",{},void 0,false),/*#__PURE__*/_jsxDEV("item:part",{},void 0,false),/*#__PURE__*/_jsxDEV(unresolved.part,{},void 0,false)]},void 0,true);const global=/*#__PURE__*/_jsxDEV(Unresolved,{},void 0,false);function shadow(Component){return/*#__PURE__*/_jsxDEV(Component,{},void 0,false)}
```
