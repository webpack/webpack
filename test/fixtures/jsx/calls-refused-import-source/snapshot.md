## parses: tree

```
Program[0,76] sourceType="module"
  body: VariableDeclaration[55,75] kind="const"
    declarations: VariableDeclarator[61,74]
      id: Identifier[61,66] name="calls"
      init: JSXElement[69,74]
        openingElement: JSXOpeningElement[69,74] selfClosing
          name: JSXIdentifier[70,71] name="a"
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
SyntaxError: The classic JSX runtime takes no importSource (1:0)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: The classic JSX runtime takes no importSource (1:0)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: The classic JSX runtime takes no importSource (1:0)
```
