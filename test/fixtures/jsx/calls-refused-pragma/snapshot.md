## parses: tree

```
Program[0,62] sourceType="module"
  body: VariableDeclaration[41,61] kind="const"
    declarations: VariableDeclarator[47,60]
      id: Identifier[47,52] name="calls"
      init: JSXElement[55,60]
        openingElement: JSXOpeningElement[55,60] selfClosing
          name: JSXIdentifier[56,57] name="a"
```

## prints {"mode":"beautify"}: code

```
const calls = <a />;
```

## prints {"mode":"minify"}: code

```
const calls=<a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: The JSX pragma is a name or a path of them (1:0)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: The JSX pragma is a name or a path of them (1:0)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: The JSX pragma is a name or a path of them (1:0)
```
