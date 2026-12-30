## blanks: code

```
class Accessors {
	set ;       
	other() {}
}
class Annotated {
	get;       
	name() { return 1; }
	set ;  
           
  
	1() {}
	static;       
	["computed"]() {}
}
class Generators {
	get;       
	*a() {}
	static ;       
	*b() {}
}
class Statics {
	static static ;       
	c() {}
	static get;       
	d() {}
	;       set;       
	;       e() {}
}
class Separated {
	get ;
	set        ;
	static          = 1
	f() {}
}
class Last {
	get ;       
}

```

## writes TypeScript's nodes: tree

```
Program[0,451] sourceType="module"
  body[0]: ClassDeclaration[0,45]
    id: Identifier[6,15] name="Accessors"
    body: ClassBody[16,45]
      body[0]: PropertyDefinition[19,31] definite
        key: Identifier[19,22] name="set"
        typeAnnotation: TSTypeAnnotation[23,31]
          typeAnnotation: TSStringKeyword[25,31]
      body[1]: MethodDefinition[33,43] kind="method"
        key: Identifier[33,38] name="other"
        value: FunctionExpression[38,43]
          body: BlockStatement[41,43]
  body[1]: ClassDeclaration[46,167]
    id: Identifier[52,61] name="Annotated"
    body: ClassBody[62,167]
      body[0]: PropertyDefinition[65,76]
        key: Identifier[65,68] name="get"
        typeAnnotation: TSTypeAnnotation[68,76]
          typeAnnotation: TSStringKeyword[70,76]
      body[1]: MethodDefinition[78,98] kind="method"
        key: Identifier[78,82] name="name"
        value: FunctionExpression[82,98]
          body: BlockStatement[85,98]
            body: ReturnStatement[87,96]
              argument: Literal[94,95] value=1 raw="1"
      body[2]: PropertyDefinition[100,122] optional
        key: Identifier[100,103] name="set"
        typeAnnotation: TSTypeAnnotation[104,122]
          typeAnnotation: TSTypeLiteral[106,122]
            members: TSPropertySignature[110,119]
              key: Identifier[110,111] name="a"
              typeAnnotation: TSTypeAnnotation[111,119]
                typeAnnotation: TSStringKeyword[113,119]
      body[3]: MethodDefinition[124,130] kind="method"
        key: Literal[124,125] value=1 raw="1"
        value: FunctionExpression[125,130]
          body: BlockStatement[128,130]
      body[4]: PropertyDefinition[132,146]
        key: Identifier[132,138] name="static"
        typeAnnotation: TSTypeAnnotation[138,146]
          typeAnnotation: TSNumberKeyword[140,146]
      body[5]: MethodDefinition[148,165] computed kind="method"
        key: Literal[149,159] value="computed" raw="\"computed\""
        value: FunctionExpression[160,165]
          body: BlockStatement[163,165]
  body[2]: ClassDeclaration[168,236]
    id: Identifier[174,184] name="Generators"
    body: ClassBody[185,236]
      body[0]: PropertyDefinition[188,199]
        key: Identifier[188,191] name="get"
        typeAnnotation: TSTypeAnnotation[191,199]
          typeAnnotation: TSStringKeyword[193,199]
      body[1]: MethodDefinition[201,208] kind="method"
        key: Identifier[202,203] name="a"
        value: FunctionExpression[203,208] generator
          body: BlockStatement[206,208]
      body[2]: PropertyDefinition[210,225] optional
        key: Identifier[210,216] name="static"
        typeAnnotation: TSTypeAnnotation[217,225]
          typeAnnotation: TSStringKeyword[219,225]
      body[3]: MethodDefinition[227,234] kind="method"
        key: Identifier[228,229] name="b"
        value: FunctionExpression[229,234] generator
          body: BlockStatement[232,234]
  body[3]: ClassDeclaration[237,351]
    id: Identifier[243,250] name="Statics"
    body: ClassBody[251,351]
      body[0]: PropertyDefinition[254,276] optional static
        key: Identifier[261,267] name="static"
        typeAnnotation: TSTypeAnnotation[268,276]
          typeAnnotation: TSStringKeyword[270,276]
      body[1]: MethodDefinition[278,284] kind="method"
        key: Identifier[278,279] name="c"
        value: FunctionExpression[279,284]
          body: BlockStatement[282,284]
      body[2]: PropertyDefinition[286,304] static
        key: Identifier[293,296] name="get"
        typeAnnotation: TSTypeAnnotation[296,304]
          typeAnnotation: TSStringKeyword[298,304]
      body[3]: MethodDefinition[306,312] kind="method"
        key: Identifier[306,307] name="d"
        value: FunctionExpression[307,312]
          body: BlockStatement[310,312]
      body[4]: PropertyDefinition[314,333] accessibility="private"
        key: Identifier[322,325] name="set"
        typeAnnotation: TSTypeAnnotation[325,333]
          typeAnnotation: TSStringKeyword[327,333]
      body[5]: MethodDefinition[335,349] kind="method" accessibility="private"
        key: Identifier[343,344] name="e"
        value: FunctionExpression[344,349]
          body: BlockStatement[347,349]
  body[4]: ClassDeclaration[352,421]
    id: Identifier[358,367] name="Separated"
    body: ClassBody[368,421]
      body[0]: PropertyDefinition[371,376] optional
        key: Identifier[371,374] name="get"
      body[1]: PropertyDefinition[378,390]
        key: Identifier[378,381] name="set"
        typeAnnotation: TSTypeAnnotation[381,389]
          typeAnnotation: TSStringKeyword[383,389]
      body[2]: PropertyDefinition[392,411] optional
        key: Identifier[392,398] name="static"
        typeAnnotation: TSTypeAnnotation[399,407]
          typeAnnotation: TSNumberKeyword[401,407]
        value: Literal[410,411] value=1 raw="1"
      body[3]: MethodDefinition[413,419] kind="method"
        key: Identifier[413,414] name="f"
        value: FunctionExpression[414,419]
          body: BlockStatement[417,419]
  body[5]: ClassDeclaration[422,450]
    id: Identifier[428,432] name="Last"
    body: ClassBody[433,450]
      body: PropertyDefinition[436,448] optional
        key: Identifier[436,439] name="get"
        typeAnnotation: TSTypeAnnotation[440,448]
          typeAnnotation: TSStringKeyword[442,448]
```

## tokenizes: tokens

```
class[0,5] name[6,15] {[16,17] name[19,22] ;[23,24] name[33,38] ([38,39] )[39,40] {[41,42] }[42,43] }[44,45] class[46,51] name[52,61] {[62,63] name[65,68] ;[68,69] name[78,82] ([82,83] )[83,84] {[85,86] return[87,93] num[94,95] ;[95,96] }[97,98] name[100,103] ;[104,105] num[124,125] ([125,126] )[126,127] {[128,129] }[129,130] name[132,138] ;[138,139] [[148,149] string[149,159|150,158]="computed" ][159,160] ([160,161] )[161,162] {[163,164] }[164,165] }[166,167] class[168,173] name[174,184] {[185,186] name[188,191] ;[191,192] *[201,202] name[202,203] ([203,204] )[204,205] {[206,207] }[207,208] name[210,216] ;[217,218] *[227,228] name[228,229] ([229,230] )[230,231] {[232,233] }[233,234] }[235,236] class[237,242] name[243,250] {[251,252] name[254,260] name[261,267] ;[268,269] name[278,279] ([279,280] )[280,281] {[282,283] }[283,284] name[286,292] name[293,296] ;[296,297] name[306,307] ([307,308] )[308,309] {[310,311] }[311,312] ;[314,315] name[322,325] ;[325,326] ;[335,336] name[343,344] ([344,345] )[345,346] {[347,348] }[348,349] }[350,351] class[352,357] name[358,367] {[368,369] name[371,374] ;[375,376] name[378,381] ;[389,390] name[392,398] =[408,409] num[410,411] name[413,414] ([414,415] )[415,416] {[417,418] }[418,419] }[420,421] class[422,427] name[428,432] {[433,434] name[436,439] ;[440,441] }[449,450] end=451
```

## parses: tree

```
Program[0,451] sourceType="module"
  body[0]: ClassDeclaration[0,45]
    id: Identifier[6,15] name="Accessors"
    body: ClassBody[16,45]
      body[0]: PropertyDefinition[19,22]
        key: Identifier[19,22] name="set"
      body[1]: MethodDefinition[33,43] kind="method"
        key: Identifier[33,38] name="other"
        value: FunctionExpression[38,43]
          body: BlockStatement[41,43]
  body[1]: ClassDeclaration[46,167]
    id: Identifier[52,61] name="Annotated"
    body: ClassBody[62,167]
      body[0]: PropertyDefinition[65,68]
        key: Identifier[65,68] name="get"
      body[1]: MethodDefinition[78,98] kind="method"
        key: Identifier[78,82] name="name"
        value: FunctionExpression[82,98]
          body: BlockStatement[85,98]
            body: ReturnStatement[87,96]
              argument: Literal[94,95] value=1 raw="1"
      body[2]: PropertyDefinition[100,103]
        key: Identifier[100,103] name="set"
      body[3]: MethodDefinition[124,130] kind="method"
        key: Literal[124,125] value=1 raw="1"
        value: FunctionExpression[125,130]
          body: BlockStatement[128,130]
      body[4]: PropertyDefinition[132,138]
        key: Identifier[132,138] name="static"
      body[5]: MethodDefinition[148,165] computed kind="method"
        key: Literal[149,159] value="computed" raw="\"computed\""
        value: FunctionExpression[160,165]
          body: BlockStatement[163,165]
  body[2]: ClassDeclaration[168,236]
    id: Identifier[174,184] name="Generators"
    body: ClassBody[185,236]
      body[0]: PropertyDefinition[188,191]
        key: Identifier[188,191] name="get"
      body[1]: MethodDefinition[201,208] kind="method"
        key: Identifier[202,203] name="a"
        value: FunctionExpression[203,208] generator
          body: BlockStatement[206,208]
      body[2]: PropertyDefinition[210,216]
        key: Identifier[210,216] name="static"
      body[3]: MethodDefinition[227,234] kind="method"
        key: Identifier[228,229] name="b"
        value: FunctionExpression[229,234] generator
          body: BlockStatement[232,234]
  body[3]: ClassDeclaration[237,351]
    id: Identifier[243,250] name="Statics"
    body: ClassBody[251,351]
      body[0]: PropertyDefinition[254,267] static
        key: Identifier[261,267] name="static"
      body[1]: MethodDefinition[278,284] kind="method"
        key: Identifier[278,279] name="c"
        value: FunctionExpression[279,284]
          body: BlockStatement[282,284]
      body[2]: PropertyDefinition[286,296] static
        key: Identifier[293,296] name="get"
      body[3]: MethodDefinition[306,312] kind="method"
        key: Identifier[306,307] name="d"
        value: FunctionExpression[307,312]
          body: BlockStatement[310,312]
      body[4]: PropertyDefinition[322,325]
        key: Identifier[322,325] name="set"
      body[5]: MethodDefinition[343,349] kind="method"
        key: Identifier[343,344] name="e"
        value: FunctionExpression[344,349]
          body: BlockStatement[347,349]
  body[4]: ClassDeclaration[352,421]
    id: Identifier[358,367] name="Separated"
    body: ClassBody[368,421]
      body[0]: PropertyDefinition[371,376]
        key: Identifier[371,374] name="get"
      body[1]: PropertyDefinition[378,390]
        key: Identifier[378,381] name="set"
      body[2]: PropertyDefinition[392,411]
        key: Identifier[392,398] name="static"
        value: Literal[410,411] value=1 raw="1"
      body[3]: MethodDefinition[413,419] kind="method"
        key: Identifier[413,414] name="f"
        value: FunctionExpression[414,419]
          body: BlockStatement[417,419]
  body[5]: ClassDeclaration[422,450]
    id: Identifier[428,432] name="Last"
    body: ClassBody[433,450]
      body: PropertyDefinition[436,439]
        key: Identifier[436,439] name="get"
```

## prints {"mode":"beautify"}: code

```
class Accessors {
  set;
  other() {}
}
class Annotated {
  get;
  name() {
    return 1;
  }
  set;
  1() {}
  static;
  ["computed"]() {}
}
class Generators {
  get;
  * a() {}
  static;
  * b() {}
}
class Statics {
  static static;
  c() {}
  static get;
  d() {}
  set;
  e() {}
}
class Separated {
  get;
  set;
  static=1;
  f() {}
}
class Last {
  get;
}
```

## prints {"mode":"minify"}: code

```
class Accessors{set;other(){}}class Annotated{get;name(){return 1}set;1(){}static;["computed"](){}}class Generators{get;*a(){}static;*b(){}}class Statics{static static;c(){}static get;d(){}set;e(){}}class Separated{get;set;static=1;f(){}}class Last{get}
```

## prints {"mode":"copy"}: code

```
class Accessors {
	set ;       
	other() {}
}
class Annotated {
	get;       
	name() { return 1; }
	set ;  
           
  
	1() {}
	static;       
	["computed"]() {}
}
class Generators {
	get;       
	*a() {}
	static ;       
	*b() {}
}
class Statics {
	static static ;       
	c() {}
	static get;       
	d() {}
	;       set;       
	;       e() {}
}
class Separated {
	get ;
	set        ;
	static          = 1
	f() {}
}
class Last {
	get ;       
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Accessors {
  set!: string;
  other() {}
}
class Annotated {
  get: string;
  name() {
    return 1;
  }
  set?: {
    a: string;
  };
  1() {}
  static: number;
  ["computed"]() {}
}
class Generators {
  get: string;
  * a() {}
  static?: string;
  * b() {}
}
class Statics {
  static static?: string;
  c() {}
  static get: string;
  d() {}
  private set: string;
  private e() {}
}
class Separated {
  get?;
  set: string;
  static?: number = 1;
  f() {}
}
class Last {
  get?: string;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Accessors{set!:string;other(){}}class Annotated{get:string;name(){return 1}set?:{a:string};1(){}static:number;["computed"](){}}class Generators{get:string;*a(){}static?:string;*b(){}}class Statics{static static?:string;c(){}static get:string;d(){}private set:string;private e(){}}class Separated{get?;set:string;static?:number=1;f(){}}class Last{get?:string}
```
