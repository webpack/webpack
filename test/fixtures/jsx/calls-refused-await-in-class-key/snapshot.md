## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,68] async
    id: Identifier[15,19] name="load"
    body: BlockStatement[22,68]
      body: ReturnStatement[25,66]
        argument: ClassExpression[32,65]
          body: ClassBody[38,65]
            body: PropertyDefinition[42,62] computed
              key: JSXElement[44,55]
                openingElement: JSXOpeningElement[44,55] selfClosing
                  name: JSXMemberExpression[45,52]
                    object: JSXIdentifier[45,50] name="await"
                    property: JSXIdentifier[51,52] name="a"
              value: Literal[60,61] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
async function load() {
  return class {
    [<await.a />] = 1;
  };
}
```

## prints {"mode":"minify"}: code

```
async function load(){return class{[<await.a/>]=1}}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:5)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:5)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:5)
```
