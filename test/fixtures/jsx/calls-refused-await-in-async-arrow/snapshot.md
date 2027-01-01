## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,37] kind="const"
    declarations: VariableDeclarator[6,36]
      id: Identifier[6,10] name="load"
      init: ArrowFunctionExpression[13,36] expression async
        body: JSXElement[25,36]
          openingElement: JSXOpeningElement[25,36] selfClosing
            name: JSXMemberExpression[26,33]
              object: JSXIdentifier[26,31] name="await"
              property: JSXIdentifier[32,33] name="a"
```

## prints {"mode":"beautify"}: code

```
const load = async () => <await.a />;
```

## prints {"mode":"minify"}: code

```
const load=async()=><await.a/>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:26)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:26)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:26)
```
