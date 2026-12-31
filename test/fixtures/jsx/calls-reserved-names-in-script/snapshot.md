## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,11] name="names"
      init: ArrayExpression[14,66]
        elements[0]: JSXElement[15,26]
          openingElement: JSXOpeningElement[15,26] selfClosing
            name: JSXMemberExpression[16,23]
              object: JSXIdentifier[16,21] name="await"
              property: JSXIdentifier[22,23] name="a"
        elements[1]: JSXElement[28,39]
          openingElement: JSXOpeningElement[28,39] selfClosing
            name: JSXMemberExpression[29,36]
              object: JSXIdentifier[29,34] name="yield"
              property: JSXIdentifier[35,36] name="a"
        elements[2]: JSXElement[41,50]
          openingElement: JSXOpeningElement[41,50] selfClosing
            name: JSXMemberExpression[42,47]
              object: JSXIdentifier[42,45] name="let"
              property: JSXIdentifier[46,47] name="a"
        elements[3]: JSXElement[52,65]
          openingElement: JSXOpeningElement[52,65] selfClosing
            name: JSXMemberExpression[53,62]
              object: JSXIdentifier[53,60] name="package"
              property: JSXIdentifier[61,62] name="a"
  body[1]: FunctionDeclaration[68,139] async
    id: Identifier[83,88] name="outer"
    body: BlockStatement[91,139]
      body: FunctionDeclaration[94,137]
        id: Identifier[103,108] name="inner"
        body: BlockStatement[111,137]
          body: ReturnStatement[115,134]
            argument: JSXElement[122,133]
              openingElement: JSXOpeningElement[122,133] selfClosing
                name: JSXMemberExpression[123,130]
                  object: JSXIdentifier[123,128] name="await"
                  property: JSXIdentifier[129,130] name="a"
  body[2]: FunctionDeclaration[140,191] generator
    id: Identifier[150,158] name="generate"
    body: BlockStatement[161,191]
      body: ReturnStatement[164,189]
        argument: ArrowFunctionExpression[171,188] expression
          body: JSXElement[177,188]
            openingElement: JSXOpeningElement[177,188] selfClosing
              name: JSXMemberExpression[178,185]
                object: JSXIdentifier[178,183] name="yield"
                property: JSXIdentifier[184,185] name="a"
```

## prints {"mode":"beautify"}: code

```
const names = [<await.a />, <yield.a />, <let.a />, <package.a />];
async function outer() {
  function inner() {
    return <await.a />;
  }
}
function* generate() {
  return () => <yield.a />;
}
```

## prints {"mode":"minify"}: code

```
const names=[<await.a/>,<yield.a/>,<let.a/>,<package.a/>];async function outer(){function inner(){return<await.a/>}}function*generate(){return()=><yield.a/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:16)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:16)
```
