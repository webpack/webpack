## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,56] generator
    id: Identifier[10,18] name="generate"
    body: BlockStatement[21,56]
      body: ReturnStatement[24,54]
        argument: ArrowFunctionExpression[31,53] expression
          params: AssignmentPattern[32,47]
            left: Identifier[32,33] name="a"
            right: JSXElement[36,47]
              openingElement: JSXOpeningElement[36,47] selfClosing
                name: JSXMemberExpression[37,44]
                  object: JSXIdentifier[37,42] name="yield"
                  property: JSXIdentifier[43,44] name="b"
          body: Identifier[52,53] name="a"
```

## prints {"mode":"beautify"}: code

```
function* generate() {
  return (a = <yield.b />) => a;
}
```

## prints {"mode":"minify"}: code

```
function*generate(){return(a=<yield.b/>)=>a}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:14)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:14)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:14)
```
