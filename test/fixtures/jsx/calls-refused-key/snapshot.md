## parses: tree

```
Program[0,32] sourceType="module"
  body: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,30]
        openingElement: JSXOpeningElement[14,30] selfClosing
          name: JSXIdentifier[15,16] name="a"
          attributes[0]: JSXSpreadAttribute[17,23]
            argument: Identifier[21,22] name="b"
          attributes[1]: JSXAttribute[24,27]
            name: JSXIdentifier[24,27] name="key"
```

## prints {"mode":"beautify"}: code

```
const calls = <a {...b} key />;
```

## prints {"mode":"minify"}: code

```
const calls=<a{...b}key/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: A "key" attribute takes a value (1:24)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: A "key" attribute takes a value (1:24)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: A "key" attribute takes a value (1:24)
```
