## parses: tree

```
Program[0,45] sourceType="module"
  body: VariableDeclaration[24,44] kind="const"
    declarations: VariableDeclarator[30,43]
      id: Identifier[30,35] name="calls"
      init: JSXElement[38,43]
        openingElement: JSXOpeningElement[38,43] selfClosing
          name: JSXIdentifier[39,40] name="a"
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
SyntaxError: The JSX runtime is either "classic" or "automatic" (1:0)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: The JSX runtime is either "classic" or "automatic" (1:0)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: The JSX runtime is either "classic" or "automatic" (1:0)
```
