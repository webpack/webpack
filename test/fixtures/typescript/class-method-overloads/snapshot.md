## blanks: code

```
class Parser {
	;             
	;                          
	constructor(input         ) {}
	;                            
	;                            
	parse(value         )         {
		return 0;
	}
	;                
	"quoted"() {}
	;                                     
	[Symbol.iterator]() {
		return [][Symbol.iterator]();
	}
}

```

## tokenizes: tokens

```
class[0,5] name[6,12] {[13,14] ;[16,17] ;[32,33] name[61,72] ([72,73] name[73,78] )[87,88] {[89,90] }[90,91] ;[93,94] ;[124,125] name[155,160] ([160,161] name[161,166] )[175,176] {[185,186] return[189,195] num[196,197] ;[197,198] }[200,201] ;[203,204] string[222,230|223,229]="quoted" ([230,231] )[231,232] {[233,234] }[234,235] ;[237,238] [[277,278] name[278,284] .[284,285] name[285,293] ][293,294] ([294,295] )[295,296] {[297,298] return[301,307] [[308,309] ][309,310] [[310,311] name[311,317] .[317,318] name[318,326] ][326,327] ([327,328] )[328,329] ;[329,330] }[332,333] }[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body: ClassDeclaration[0,335]
    id: Identifier[6,12] name="Parser"
    body: ClassBody[13,335]
      body[0]: MethodDefinition[61,91] kind="constructor"
        key: Identifier[61,72] name="constructor"
        value: FunctionExpression[72,91]
          params: Identifier[73,78] name="input"
          body: BlockStatement[89,91]
      body[1]: MethodDefinition[155,201] kind="method"
        key: Identifier[155,160] name="parse"
        value: FunctionExpression[160,201]
          params: Identifier[161,166] name="value"
          body: BlockStatement[185,201]
            body: ReturnStatement[189,198]
              argument: Literal[196,197] value=0 raw="0"
      body[2]: MethodDefinition[222,235] kind="method"
        key: Literal[222,230] value="quoted" raw="\"quoted\""
        value: FunctionExpression[230,235]
          body: BlockStatement[233,235]
      body[3]: MethodDefinition[277,333] computed kind="method"
        key: MemberExpression[278,293]
          object: Identifier[278,284] name="Symbol"
          property: Identifier[285,293] name="iterator"
        value: FunctionExpression[294,333]
          body: BlockStatement[297,333]
            body: ReturnStatement[301,330]
              argument: CallExpression[308,329]
                callee: MemberExpression[308,327] computed
                  object: ArrayExpression[308,310]
                  property: MemberExpression[311,326]
                    object: Identifier[311,317] name="Symbol"
                    property: Identifier[318,326] name="iterator"
```

## prints {"mode":"beautify"}: code

```
class Parser {
  constructor(input) {}
  parse(value) {
    return 0;
  }
  quoted() {}
  [Symbol.iterator]() {
    return [][Symbol.iterator]();
  }
}
```

## prints {"mode":"minify"}: code

```
class Parser{constructor(input){}parse(value){return 0}quoted(){}[Symbol.iterator](){return[][Symbol.iterator]()}}
```

## prints {"mode":"copy"}: code

```
class Parser {
	;             
	;                          
	constructor(input         ) {}
	;                            
	;                            
	parse(value         )         {
		return 0;
	}
	;                
	"quoted"() {}
	;                                     
	[Symbol.iterator]() {
		return [][Symbol.iterator]();
	}
}

```

## writes TypeScript's nodes: tree

```
Program[0,336] sourceType="module"
  body: ClassDeclaration[0,335]
    id: Identifier[6,12] name="Parser"
    body: ClassBody[13,335]
      body[0]: MethodDefinition[16,30] kind="constructor"
        key: Identifier[16,27] name="constructor"
        value: TSEmptyBodyFunctionExpression[27,30]
      body[1]: MethodDefinition[32,59] kind="constructor"
        key: Identifier[32,43] name="constructor"
        value: TSEmptyBodyFunctionExpression[43,59]
          params: Identifier[44,57] name="input"
            typeAnnotation: TSTypeAnnotation[49,57]
              typeAnnotation: TSStringKeyword[51,57]
      body[2]: MethodDefinition[61,91] kind="constructor"
        key: Identifier[61,72] name="constructor"
        value: FunctionExpression[72,91]
          params: Identifier[73,87] name="input" optional
            typeAnnotation: TSTypeAnnotation[79,87]
              typeAnnotation: TSStringKeyword[81,87]
          body: BlockStatement[89,91]
      body[3]: MethodDefinition[93,122] kind="method"
        key: Identifier[93,98] name="parse"
        value: TSEmptyBodyFunctionExpression[98,122]
          params: Identifier[99,112] name="value"
            typeAnnotation: TSTypeAnnotation[104,112]
              typeAnnotation: TSStringKeyword[106,112]
          returnType: TSTypeAnnotation[113,121]
            typeAnnotation: TSNumberKeyword[115,121]
      body[4]: MethodDefinition[124,153] kind="method"
        key: Identifier[124,129] name="parse"
        value: TSEmptyBodyFunctionExpression[129,153]
          params: Identifier[130,143] name="value"
            typeAnnotation: TSTypeAnnotation[135,143]
              typeAnnotation: TSNumberKeyword[137,143]
          returnType: TSTypeAnnotation[144,152]
            typeAnnotation: TSNumberKeyword[146,152]
      body[5]: MethodDefinition[155,201] kind="method"
        key: Identifier[155,160] name="parse"
        value: FunctionExpression[160,201]
          params: Identifier[161,175] name="value"
            typeAnnotation: TSTypeAnnotation[166,175]
              typeAnnotation: TSUnknownKeyword[168,175]
          returnType: TSTypeAnnotation[176,184]
            typeAnnotation: TSNumberKeyword[178,184]
          body: BlockStatement[185,201]
            body: ReturnStatement[189,198]
              argument: Literal[196,197] value=0 raw="0"
      body[6]: MethodDefinition[203,220] kind="method"
        key: Literal[203,211] value="quoted" raw="\"quoted\""
        value: TSEmptyBodyFunctionExpression[211,220]
          returnType: TSTypeAnnotation[213,219]
            typeAnnotation: TSVoidKeyword[215,219]
      body[7]: MethodDefinition[222,235] kind="method"
        key: Literal[222,230] value="quoted" raw="\"quoted\""
        value: FunctionExpression[230,235]
          body: BlockStatement[233,235]
      body[8]: MethodDefinition[237,275] computed kind="method"
        key: MemberExpression[238,253]
          object: Identifier[238,244] name="Symbol"
          property: Identifier[245,253] name="iterator"
        value: TSEmptyBodyFunctionExpression[254,275]
          returnType: TSTypeAnnotation[256,274]
            typeAnnotation: TSTypeReference[258,274]
              typeName: Identifier[258,266] name="Iterator"
              typeArguments: TSTypeParameterInstantiation[266,274]
                params: TSNumberKeyword[267,273]
      body[9]: MethodDefinition[277,333] computed kind="method"
        key: MemberExpression[278,293]
          object: Identifier[278,284] name="Symbol"
          property: Identifier[285,293] name="iterator"
        value: FunctionExpression[294,333]
          body: BlockStatement[297,333]
            body: ReturnStatement[301,330]
              argument: CallExpression[308,329]
                callee: MemberExpression[308,327] computed
                  object: ArrayExpression[308,310]
                  property: MemberExpression[311,326]
                    object: Identifier[311,317] name="Symbol"
                    property: Identifier[318,326] name="iterator"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Parser {
  constructor();
  constructor(input: string);
  constructor(input?: string) {}
  parse(value: string): number;
  parse(value: number): number;
  parse(value: unknown): number {
    return 0;
  }
  quoted(): void;
  quoted() {}
  [Symbol.iterator](): Iterator<number>;
  [Symbol.iterator]() {
    return [][Symbol.iterator]();
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Parser{constructor();constructor(input:string);constructor(input?:string){}parse(value:string):number;parse(value:number):number;parse(value:unknown):number{return 0}quoted():void;quoted(){}[Symbol.iterator]():Iterator<number>;[Symbol.iterator](){return[][Symbol.iterator]()}}
```
