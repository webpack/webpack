## parses: tree

```
Program[0,45] sourceType="module"
  body: ClassDeclaration[0,44]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,44]
      body: PropertyDefinition[11,42]
        key: Identifier[11,12] name="b"
        value: ArrowFunctionExpression[15,41] expression
          params: AssignmentPattern[16,35]
            left: Identifier[16,17] name="c"
            right: JSXElement[20,35]
              openingElement: JSXOpeningElement[20,35] selfClosing
                name: JSXMemberExpression[21,32]
                  object: JSXIdentifier[21,30] name="arguments"
                  property: JSXIdentifier[31,32] name="d"
          body: Identifier[40,41] name="c"
```

## prints {"mode":"beautify"}: code

```
class A {
  b = (c = <arguments.d />) => c;
}
```

## prints {"mode":"minify"}: code

```
class A{b=(c=<arguments.d/>)=>c}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:11)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:11)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:11)
```
