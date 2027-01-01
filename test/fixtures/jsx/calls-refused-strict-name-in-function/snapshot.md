## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,15] name="strict"
    body: BlockStatement[18,59]
      body[0]: ExpressionStatement[21,34] directive="use strict"
        expression: Literal[21,33] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[36,57]
        argument: JSXElement[43,56]
          openingElement: JSXOpeningElement[43,56] selfClosing
            name: JSXMemberExpression[44,53]
              object: JSXIdentifier[44,51] name="package"
              property: JSXIdentifier[52,53] name="a"
```

## prints {"mode":"beautify"}: code

```
function strict() {
  "use strict";
  return <package.a />;
}
```

## prints {"mode":"minify"}: code

```
function strict(){"use strict";return<package.a/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `package` is no name of a variable (3:9)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `package` is no name of a variable (3:9)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `package` is no name of a variable (3:9)
```
