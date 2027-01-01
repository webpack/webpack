## parses: tree

```
Program[0,66] sourceType="module"
  body: VariableDeclaration[45,65] kind="const"
    declarations: VariableDeclarator[51,64]
      id: Identifier[51,56] name="calls"
      init: JSXElement[59,64]
        openingElement: JSXOpeningElement[59,64] selfClosing
          name: JSXIdentifier[60,61] name="a"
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
SyntaxError: The automatic JSX runtime takes no pragma or pragmaFrag (1:0)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: The automatic JSX runtime takes no pragma or pragmaFrag (1:0)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: The automatic JSX runtime takes no pragma or pragmaFrag (1:0)
```
