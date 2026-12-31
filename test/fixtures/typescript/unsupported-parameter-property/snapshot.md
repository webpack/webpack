## blanks: errors

```
error[27,34]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,78] sourceType="module"
  body: ClassDeclaration[0,77]
    id: Identifier[6,11] name="Point"
    body: ClassBody[12,77]
      body: MethodDefinition[15,75] kind="constructor"
        key: Identifier[15,26] name="constructor"
        value: FunctionExpression[26,75]
          params[0]: TSParameterProperty[27,44] accessibility="private"
            parameter: Identifier[35,44] name="x"
              typeAnnotation: TSTypeAnnotation[36,44]
                typeAnnotation: TSNumberKeyword[38,44]
          params[1]: TSParameterProperty[46,71] readonly accessibility="public"
            parameter: Identifier[62,71] name="y"
              typeAnnotation: TSTypeAnnotation[63,71]
                typeAnnotation: TSNumberKeyword[65,71]
          body: BlockStatement[73,75]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Point {
  constructor(
    private x: number,
    public readonly y: number,
  ) {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Point{constructor(private x:number,public readonly y:number){}}
```
