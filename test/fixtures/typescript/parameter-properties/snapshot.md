## blanks: errors

```
error[27,33]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,260] sourceType="module"
  body[0]: ClassDeclaration[0,127]
    id: Identifier[6,11] name="Point"
    body: ClassBody[12,127]
      body: MethodDefinition[15,125] kind="constructor"
        key: Identifier[15,26] name="constructor"
        value: FunctionExpression[26,125]
          params[0]: TSParameterProperty[27,43] accessibility="public"
            parameter: Identifier[34,43] name="x"
              typeAnnotation: TSTypeAnnotation[35,43]
                typeAnnotation: TSNumberKeyword[37,43]
          params[1]: TSParameterProperty[45,67] readonly accessibility="private"
            parameter: AssignmentPattern[62,67]
              left: Identifier[62,63] name="y"
              right: Literal[66,67] value=1 raw="1"
          params[2]: TSParameterProperty[69,89] accessibility="protected"
            parameter: Identifier[79,89] name="z" optional
              typeAnnotation: TSTypeAnnotation[81,89]
                typeAnnotation: TSStringKeyword[83,89]
          params[3]: TSParameterProperty[91,121] readonly
            parameter: AssignmentPattern[100,121]
              left: Identifier[100,116] name="w"
                typeAnnotation: TSTypeAnnotation[101,116]
                  typeAnnotation: TSTypeReference[103,116]
                    typeName: Identifier[103,108] name="Array"
                    typeArguments: TSTypeParameterInstantiation[108,116]
                      params: TSNumberKeyword[109,115]
              right: ArrayExpression[119,121]
          body: BlockStatement[123,125]
  body[1]: ClassDeclaration[128,259]
    id: Identifier[134,141] name="Derived"
    superClass: Identifier[150,155] name="Point"
    body: ClassBody[156,259]
      body: MethodDefinition[159,257] kind="constructor"
        key: Identifier[159,170] name="constructor"
        value: FunctionExpression[170,257]
          params[0]: TSParameterProperty[171,189] override
            parameter: Identifier[180,189] name="x"
              typeAnnotation: TSTypeAnnotation[181,189]
                typeAnnotation: TSNumberKeyword[183,189]
          params[1]: TSParameterProperty[191,225] override readonly accessibility="public"
            parameter: Identifier[216,225] name="y"
              typeAnnotation: TSTypeAnnotation[217,225]
                typeAnnotation: TSNumberKeyword[219,225]
          params[2]: Identifier[227,232] name="plain"
          params[3]: Identifier[234,242] name="readonly"
          body: BlockStatement[244,257]
            body: ExpressionStatement[246,255]
              expression: CallExpression[246,254]
                callee: Super[246,251]
                arguments: Identifier[252,253] name="x"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Point {
  constructor(
    public x: number,
    private readonly y = 1,
    protected z?: string,
    readonly w: Array<number> = [],
  ) {}
}
class Derived extends Point {
  constructor(
    override x: number,
    public override readonly y: number,
    plain,
    readonly,
  ) {
    super(x);
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Point{constructor(public x:number,private readonly y=1,protected z?:string,readonly w:Array<number>=[]){}}class Derived extends Point{constructor(override x:number,public override readonly y:number,plain,readonly){super(x)}}
```
