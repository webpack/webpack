## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: TSEnumDeclaration[0,16]
    id: Identifier[5,6] name="A"
    body: TSEnumBody[7,16]
      members: TSEnumMember[9,14]
        id: Identifier[9,10] name="b"
        initializer: Literal[13,14] value=1 raw="1"
  body[1]: VariableDeclaration[17,35] kind="const"
    declarations: VariableDeclarator[23,34]
      id: Identifier[23,24] name="c"
      init: JSXElement[27,34]
        openingElement: JSXOpeningElement[27,34] selfClosing
          name: JSXMemberExpression[28,31]
            object: JSXIdentifier[28,29] name="A"
            property: JSXIdentifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
enum A {
  b = 1,
}
const c = <A.b />;
```

## prints {"mode":"minify"}: code

```
enum A{b=1}const c=<A.b/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
import { jsx as _jsx } from "react/jsx-runtime";
enum A {
  b = 1,
}
const c = /*#__PURE__*/_jsx(A.b, {});
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
enum A{b=1}const c=/*#__PURE__*/React.createElement(A.b,null);
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
import{jsxDEV as _jsxDEV}from"react/jsx-dev-runtime";enum A{b=1}const c=/*#__PURE__*/_jsxDEV(A.b,{},void 0,false);
```
