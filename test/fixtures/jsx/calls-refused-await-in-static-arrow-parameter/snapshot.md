## parses: tree

```
Program[0,60] sourceType="module"
  body: ClassDeclaration[0,59]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,59]
      body: StaticBlock[11,57]
        body: ExpressionStatement[22,54]
          expression: AssignmentExpression[22,53] operator="="
            left: MemberExpression[22,28]
              object: ThisExpression[22,26]
              property: Identifier[27,28] name="b"
            right: ArrowFunctionExpression[31,53] expression
              params: AssignmentPattern[32,47]
                left: Identifier[32,33] name="c"
                right: JSXElement[36,47]
                  openingElement: JSXOpeningElement[36,47] selfClosing
                    name: JSXMemberExpression[37,44]
                      object: JSXIdentifier[37,42] name="await"
                      property: JSXIdentifier[43,44] name="d"
              body: Identifier[52,53] name="c"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    this.b = (c = <await.d />) => c;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{this.b=(c=<await.d/>)=>c}}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:17)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:17)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:17)
```
