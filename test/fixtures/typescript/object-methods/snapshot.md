## blanks: code

```
const object = {
	method   (value   )    {
		return value;
	},
	get value()         {
		return 1;
	},
	set value(next        ) {},
	async *generator   ()                    {},
	arrow: (x        )         => x
};

```

## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] name[18,24] ([27,28] name[28,33] )[36,37] {[41,42] return[45,51] name[52,57] ;[57,58] }[60,61] ,[61,62] name[64,67] name[68,73] ([73,74] )[74,75] {[84,85] return[88,94] num[95,96] ;[96,97] }[99,100] ,[100,101] name[103,106] name[107,112] ([112,113] name[113,117] )[125,126] {[127,128] }[128,129] ,[129,130] name[132,137] *[138,139] name[139,148] ([151,152] )[152,153] {[173,174] }[174,175] ,[175,176] name[178,183] :[183,184] ([185,186] name[186,187] )[195,196] =>[205,207] name[208,209] }[210,211] ;[211,212] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body: VariableDeclaration[0,212] kind="const"
    declarations: VariableDeclarator[6,211]
      id: Identifier[6,12] name="object"
      init: ObjectExpression[15,211]
        properties[0]: Property[18,61] method kind="init"
          key: Identifier[18,24] name="method"
          value: FunctionExpression[27,61]
            params: Identifier[28,33] name="value"
            body: BlockStatement[41,61]
              body: ReturnStatement[45,58]
                argument: Identifier[52,57] name="value"
        properties[1]: Property[64,100] kind="get"
          key: Identifier[68,73] name="value"
          value: FunctionExpression[73,100]
            body: BlockStatement[84,100]
              body: ReturnStatement[88,97]
                argument: Literal[95,96] value=1 raw="1"
        properties[2]: Property[103,129] kind="set"
          key: Identifier[107,112] name="value"
          value: FunctionExpression[112,129]
            params: Identifier[113,117] name="next"
            body: BlockStatement[127,129]
        properties[3]: Property[132,175] method kind="init"
          key: Identifier[139,148] name="generator"
          value: FunctionExpression[151,175] generator async
            body: BlockStatement[173,175]
        properties[4]: Property[178,209] kind="init"
          key: Identifier[178,183] name="arrow"
          value: ArrowFunctionExpression[185,209] expression
            params: Identifier[186,187] name="x"
            body: Identifier[208,209] name="x"
```

## prints {"mode":"beautify"}: code

```
const object = {
  method(value) {
    return value;
  },
  get value() {
    return 1;
  },
  set value(next) {},
  async *generator() {},
  arrow: (x) => x,
};
```

## prints {"mode":"minify"}: code

```
const object={method(value){return value},get value(){return 1},set value(next){},async*generator(){},arrow:x=>x};
```

## prints {"mode":"copy"}: code

```
const object = {
	method   (value   )    {
		return value;
	},
	get value()         {
		return 1;
	},
	set value(next        ) {},
	async *generator   ()                    {},
	arrow: (x        )         => x
};

```

## writes TypeScript's nodes: tree

```
Program[0,213] sourceType="module"
  body: VariableDeclaration[0,212] kind="const"
    declarations: VariableDeclarator[6,211]
      id: Identifier[6,12] name="object"
      init: ObjectExpression[15,211]
        properties[0]: Property[18,61] method kind="init"
          key: Identifier[18,24] name="method"
          value: FunctionExpression[24,61]
            typeParameters: TSTypeParameterDeclaration[24,27]
              params: TSTypeParameter[25,26]
                name: Identifier[25,26] name="T"
            params: Identifier[28,36] name="value"
              typeAnnotation: TSTypeAnnotation[33,36]
                typeAnnotation: TSTypeReference[35,36]
                  typeName: Identifier[35,36] name="T"
            returnType: TSTypeAnnotation[37,40]
              typeAnnotation: TSTypeReference[39,40]
                typeName: Identifier[39,40] name="T"
            body: BlockStatement[41,61]
              body: ReturnStatement[45,58]
                argument: Identifier[52,57] name="value"
        properties[1]: Property[64,100] kind="get"
          key: Identifier[68,73] name="value"
          value: FunctionExpression[73,100]
            returnType: TSTypeAnnotation[75,83]
              typeAnnotation: TSNumberKeyword[77,83]
            body: BlockStatement[84,100]
              body: ReturnStatement[88,97]
                argument: Literal[95,96] value=1 raw="1"
        properties[2]: Property[103,129] kind="set"
          key: Identifier[107,112] name="value"
          value: FunctionExpression[112,129]
            params: Identifier[113,125] name="next"
              typeAnnotation: TSTypeAnnotation[117,125]
                typeAnnotation: TSNumberKeyword[119,125]
            body: BlockStatement[127,129]
        properties[3]: Property[132,175] method kind="init"
          key: Identifier[139,148] name="generator"
          value: FunctionExpression[148,175] generator async
            typeParameters: TSTypeParameterDeclaration[148,151]
              params: TSTypeParameter[149,150]
                name: Identifier[149,150] name="T"
            returnType: TSTypeAnnotation[153,172]
              typeAnnotation: TSTypeReference[155,172]
                typeName: Identifier[155,169] name="AsyncGenerator"
                typeArguments: TSTypeParameterInstantiation[169,172]
                  params: TSTypeReference[170,171]
                    typeName: Identifier[170,171] name="T"
            body: BlockStatement[173,175]
        properties[4]: Property[178,209] kind="init"
          key: Identifier[178,183] name="arrow"
          value: ArrowFunctionExpression[185,209] expression
            params: Identifier[186,195] name="x"
              typeAnnotation: TSTypeAnnotation[187,195]
                typeAnnotation: TSNumberKeyword[189,195]
            returnType: TSTypeAnnotation[196,204]
              typeAnnotation: TSNumberKeyword[198,204]
            body: Identifier[208,209] name="x"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const object = {
  method<T>(value: T): T {
    return value;
  },
  get value(): number {
    return 1;
  },
  set value(next: number) {},
  async *generator<T>(): AsyncGenerator<T> {},
  arrow: (x: number): number => x,
};
```

## prints {"typescript":true,"mode":"minify"}: code

```
const object={method<T>(value:T):T{return value},get value():number{return 1},set value(next:number){},async*generator<T>():AsyncGenerator<T>{},arrow:(x:number):number=>x};
```
