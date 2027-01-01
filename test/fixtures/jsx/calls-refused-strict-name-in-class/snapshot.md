## parses: tree

```
Program[0,45] sourceType="module"
  body: ClassDeclaration[0,44]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,44]
      body: MethodDefinition[11,42] kind="method"
        key: Identifier[11,12] name="b"
        value: FunctionExpression[12,42]
          body: BlockStatement[15,42]
            body: ReturnStatement[19,39]
              argument: JSXElement[26,38]
                openingElement: JSXOpeningElement[26,38] selfClosing
                  name: JSXMemberExpression[27,35]
                    object: JSXIdentifier[27,33] name="static"
                    property: JSXIdentifier[34,35] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  b() {
    return <static.a />;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{b(){return<static.a/>}}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `static` is no name of a variable (3:10)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `static` is no name of a variable (3:10)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `static` is no name of a variable (3:10)
```
