## blanks: errors

```
error[23,29]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,74] sourceType="module"
  body: ClassDeclaration[0,73]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,73]
      body: MethodDefinition[11,71] kind="constructor"
        key: Identifier[11,22] name="constructor"
        value: FunctionExpression[22,71]
          params[0]: TSParameterProperty[23,34] accessibility="public"
            parameter: Identifier[30,34] name="a"
              typeAnnotation: TSTypeAnnotation[31,34]
                typeAnnotation: TSTypeReference[33,34]
                  typeName: Identifier[33,34] name="b"
          params[1]: TSParameterProperty[36,49] accessibility="private"
            parameter: Identifier[44,49] name="c" optional
              typeAnnotation: TSTypeAnnotation[46,49]
                typeAnnotation: TSTypeReference[48,49]
                  typeName: Identifier[48,49] name="d"
          body: BlockStatement[51,71]
            body: ExpressionStatement[55,68] directive="use strict"
              expression: Literal[55,67] value="use strict" raw="\"use strict\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A {
  constructor(
    public a: b,
    private c?: d,
  ) {
    "use strict";
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A{constructor(public a:b,private c?:d){"use strict"}}
```
