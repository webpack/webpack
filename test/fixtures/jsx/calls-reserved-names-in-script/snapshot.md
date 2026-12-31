## parses: tree

```
Program[0,307] sourceType="module"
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
  body[3]: FunctionDeclaration[192,306] async
    id: Identifier[207,213] name="fields"
    body: BlockStatement[216,306]
      body: ReturnStatement[219,304]
        argument: ArrayExpression[226,303]
          elements[0]: ClassExpression[230,261]
            body: ClassBody[236,261]
              body: PropertyDefinition[241,257]
                key: Identifier[241,242] name="a"
                value: JSXElement[245,256]
                  openingElement: JSXOpeningElement[245,256] selfClosing
                    name: JSXMemberExpression[246,253]
                      object: JSXIdentifier[246,251] name="await"
                      property: JSXIdentifier[252,253] name="b"
          elements[1]: ArrowFunctionExpression[265,300] expression
            body: ArrowFunctionExpression[274,300] expression
              params: AssignmentPattern[275,290]
                left: Identifier[275,276] name="a"
                right: JSXElement[279,290]
                  openingElement: JSXOpeningElement[279,290] selfClosing
                    name: JSXMemberExpression[280,287]
                      object: JSXIdentifier[280,285] name="await"
                      property: JSXIdentifier[286,287] name="b"
              body: Identifier[299,300] name="a"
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
async function fields() {
  return [
    class {
      a = <await.b />;
    },
    () => (a = <await.b />) => a
  ];
}
```

## prints {"mode":"minify"}: code

```
const names=[<await.a/>,<yield.a/>,<let.a/>,<package.a/>];async function outer(){function inner(){return<await.a/>}}function*generate(){return()=><yield.a/>}async function fields(){return[class{a=<await.b/>},()=>(a=<await.b/>)=>a]}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:16)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:16)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (1:16)
```
