## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,46] async
    id: Identifier[15,19] name="load"
    body: BlockStatement[22,46]
      body: ReturnStatement[25,44]
        argument: JSXElement[32,43]
          openingElement: JSXOpeningElement[32,43] selfClosing
            name: JSXMemberExpression[33,40]
              object: JSXIdentifier[33,38] name="await"
              property: JSXIdentifier[39,40] name="a"
```

## prints {"mode":"beautify"}: code

```
async function load() {
  return <await.a />;
}
```

## prints {"mode":"minify"}: code

```
async function load(){return<await.a/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:9)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:9)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:9)
```
