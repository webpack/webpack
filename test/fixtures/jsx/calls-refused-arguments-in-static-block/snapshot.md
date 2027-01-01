## parses: tree

```
Program[0,53] sourceType="module"
  body: ClassDeclaration[0,52]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,52]
      body: StaticBlock[11,50]
        body: ExpressionStatement[22,47]
          expression: AssignmentExpression[22,46] operator="="
            left: MemberExpression[22,28]
              object: ThisExpression[22,26]
              property: Identifier[27,28] name="b"
            right: JSXElement[31,46]
              openingElement: JSXOpeningElement[31,46] selfClosing
                name: JSXMemberExpression[32,43]
                  object: JSXIdentifier[32,41] name="arguments"
                  property: JSXIdentifier[42,43] name="c"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    this.b = <arguments.c />;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{this.b=<arguments.c/>}}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (3:12)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (3:12)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (3:12)
```
