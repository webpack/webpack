## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,45] generator
    id: Identifier[10,18] name="generate"
    body: BlockStatement[21,45]
      body: ReturnStatement[24,43]
        argument: JSXElement[31,42]
          openingElement: JSXOpeningElement[31,42] selfClosing
            name: JSXMemberExpression[32,39]
              object: JSXIdentifier[32,37] name="yield"
              property: JSXIdentifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
function* generate() {
  return <yield.a />;
}
```

## prints {"mode":"minify"}: code

```
function*generate(){return<yield.a/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:9)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:9)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `yield` is no name of a variable (2:9)
```
