## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[6,25]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,25]
        openingElement: JSXOpeningElement[14,25] selfClosing
          name: JSXMemberExpression[15,22]
            object: JSXIdentifier[15,20] name="class"
            property: JSXIdentifier[21,22] name="a"
```

## prints {"mode":"beautify"}: code

```
const calls = <class.a />;
```

## prints {"mode":"minify"}: code

```
const calls=<class.a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `class` is no name of a variable (1:15)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `class` is no name of a variable (1:15)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `class` is no name of a variable (1:15)
```
