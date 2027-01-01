## parses: tree

```
Program[0,34] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body: PropertyDefinition[11,31]
        key: Identifier[11,12] name="b"
        value: JSXElement[15,30]
          openingElement: JSXOpeningElement[15,30] selfClosing
            name: JSXMemberExpression[16,27]
              object: JSXIdentifier[16,25] name="arguments"
              property: JSXIdentifier[26,27] name="c"
```

## prints {"mode":"beautify"}: code

```
class A {
  b = <arguments.c />;
}
```

## prints {"mode":"minify"}: code

```
class A{b=<arguments.c/>}
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:6)
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:6)
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
SyntaxError: `arguments` is no name of a variable (2:6)
```
