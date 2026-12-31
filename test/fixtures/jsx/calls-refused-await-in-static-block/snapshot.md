## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,48]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,48]
      body: StaticBlock[11,46]
        body: ExpressionStatement[22,43]
          expression: AssignmentExpression[22,42] operator="="
            left: MemberExpression[22,28]
              object: ThisExpression[22,26]
              property: Identifier[27,28] name="b"
            right: JSXElement[31,42]
              openingElement: JSXOpeningElement[31,42] selfClosing
                name: JSXMemberExpression[32,39]
                  object: JSXIdentifier[32,37] name="await"
                  property: JSXIdentifier[38,39] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    this.b = <await.a />;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{this.b=<await.a/>}}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:12)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:12)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `await` is no name of a variable (3:12)
```
