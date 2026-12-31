## parses: tree

```
Program[0,43] sourceType="module"
  body: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,41]
        openingElement: JSXOpeningElement[14,41] selfClosing
          name: JSXIdentifier[15,16] name="a"
          attributes[0]: JSXAttribute[17,27]
            name: JSXIdentifier[17,23] name="__self"
            value: JSXExpressionContainer[24,27]
              expression: Identifier[25,26] name="b"
          attributes[1]: JSXAttribute[28,38]
            name: JSXIdentifier[28,34] name="__self"
            value: JSXExpressionContainer[35,38]
              expression: Identifier[36,37] name="c"
```

## prints {"mode":"beautify"}: code

```
const calls = <a __self={b} __self={c} />;
```

## prints {"mode":"minify"}: code

```
const calls=<a __self={b}__self={c}/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: An element takes one __self attribute (1:28)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=/*#__PURE__*/React.createElement("a",{__self:b,__self:c});
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: An element takes one __self attribute (1:28)
```
