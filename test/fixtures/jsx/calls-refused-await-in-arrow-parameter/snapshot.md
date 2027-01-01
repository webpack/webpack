## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57] async
    id: Identifier[15,19] name="load"
    body: BlockStatement[22,57]
      body: ReturnStatement[25,55]
        argument: ArrowFunctionExpression[32,54] expression
          params: AssignmentPattern[33,48]
            left: Identifier[33,34] name="a"
            right: JSXElement[37,48]
              openingElement: JSXOpeningElement[37,48] selfClosing
                name: JSXMemberExpression[38,45]
                  object: JSXIdentifier[38,43] name="await"
                  property: JSXIdentifier[44,45] name="b"
          body: Identifier[53,54] name="a"
```

## prints {"mode":"beautify"}: code

```
async function load() {
  return (a = <await.b />) => a;
}
```

## prints {"mode":"minify"}: code

```
async function load(){return(a=<await.b/>)=>a}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:14)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:14)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (2:14)
```
