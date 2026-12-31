## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,11] name="calls"
      init: JSXElement[14,23]
        openingElement: JSXOpeningElement[14,23] selfClosing
          name: JSXMemberExpression[15,20]
            object: JSXIdentifier[15,18] name="a-b"
            property: JSXIdentifier[19,20] name="c"
```

## prints {"mode":"beautify"}: code

```
const calls = <a-b.c />;
```

## prints {"mode":"minify"}: code

```
const calls=<a-b.c/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `a-b` is no name of a variable (1:15)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `a-b` is no name of a variable (1:15)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `a-b` is no name of a variable (1:15)
```
