## blanks: code

```
class Shape {
	;         size()         {
		return 1;
	}
	;      static make()        {
		return new Shape();
	}
	;                label         = "shape";
	;                      
	;         draw() {}
	static #count = 0;
	;      "quoted"()         {
		return "q";
	}
	;      [Symbol.iterator]()                   {
		return [][Symbol.iterator]();
	}
	static {}
	get area()         {
		return 1;
	}
	;      async *items()                         {}
	static
	field = 1;
	method(label = `x`)         {
		return label;
	}
	;      get()                   {
		return [1, 2];
	}
}
export default Shape;

```

## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] ;[15,16] name[25,29] ([29,30] )[30,31] {[40,41] return[44,50] num[51,52] ;[52,53] }[55,56] ;[58,59] name[65,71] name[72,76] ([76,77] )[77,78] {[86,87] return[90,96] new[97,100] name[101,106] ([106,107] )[107,108] ;[108,109] }[111,112] ;[114,115] name[131,136] =[145,146] string[147,154|148,153]="shape" ;[154,155] ;[157,158] ;[182,183] name[192,196] ([196,197] )[197,198] {[199,200] }[200,201] name[203,209] privateId[210,216|211,216]="count" =[217,218] num[219,220] ;[220,221] ;[223,224] string[230,238|231,237]="quoted" ([238,239] )[239,240] {[249,250] return[253,259] string[260,263|261,262]="q" ;[263,264] }[266,267] ;[269,270] [[276,277] name[277,283] .[283,284] name[284,292] ][292,293] ([293,294] )[294,295] {[314,315] return[318,324] [[325,326] ][326,327] [[327,328] name[328,334] .[334,335] name[335,343] ][343,344] ([344,345] )[345,346] ;[346,347] }[349,350] name[352,358] {[359,360] }[360,361] name[363,366] name[367,371] ([371,372] )[372,373] {[382,383] return[386,392] num[393,394] ;[394,395] }[397,398] ;[400,401] name[407,412] *[413,414] name[414,419] ([419,420] )[420,421] {[446,447] }[447,448] name[450,456] name[458,463] =[464,465] num[466,467] ;[467,468] name[470,476] ([476,477] name[477,482] =[483,484] `[485,486] template[486,487] `[487,488] )[488,489] {[498,499] return[502,508] name[509,514] ;[514,515] }[517,518] ;[520,521] name[527,530] ([530,531] )[531,532] {[551,552] return[555,561] [[562,563] num[563,564] ,[564,565] num[566,567] ][567,568] ;[568,569] }[571,572] }[573,574] export[575,581] default[582,589] name[590,595] ;[595,596] end=597
```

## parses: tree

```
Program[0,597] sourceType="module"
  body[0]: ClassDeclaration[0,574]
    id: Identifier[6,11] name="Shape"
    body: ClassBody[12,574]
      body[0]: MethodDefinition[25,56] kind="method"
        key: Identifier[25,29] name="size"
        value: FunctionExpression[29,56]
          body: BlockStatement[40,56]
            body: ReturnStatement[44,53]
              argument: Literal[51,52] value=1 raw="1"
      body[1]: MethodDefinition[65,112] static kind="method"
        key: Identifier[72,76] name="make"
        value: FunctionExpression[76,112]
          body: BlockStatement[86,112]
            body: ReturnStatement[90,109]
              argument: NewExpression[97,108]
                callee: Identifier[101,106] name="Shape"
      body[2]: PropertyDefinition[131,155]
        key: Identifier[131,136] name="label"
        value: Literal[147,154] value="shape" raw="\"shape\""
      body[3]: MethodDefinition[192,201] kind="method"
        key: Identifier[192,196] name="draw"
        value: FunctionExpression[196,201]
          body: BlockStatement[199,201]
      body[4]: PropertyDefinition[203,221] static
        key: PrivateIdentifier[210,216] name="count"
        value: Literal[219,220] value=0 raw="0"
      body[5]: MethodDefinition[230,267] kind="method"
        key: Literal[230,238] value="quoted" raw="\"quoted\""
        value: FunctionExpression[238,267]
          body: BlockStatement[249,267]
            body: ReturnStatement[253,264]
              argument: Literal[260,263] value="q" raw="\"q\""
      body[6]: MethodDefinition[276,350] computed kind="method"
        key: MemberExpression[277,292]
          object: Identifier[277,283] name="Symbol"
          property: Identifier[284,292] name="iterator"
        value: FunctionExpression[293,350]
          body: BlockStatement[314,350]
            body: ReturnStatement[318,347]
              argument: CallExpression[325,346]
                callee: MemberExpression[325,344] computed
                  object: ArrayExpression[325,327]
                  property: MemberExpression[328,343]
                    object: Identifier[328,334] name="Symbol"
                    property: Identifier[335,343] name="iterator"
      body[7]: StaticBlock[352,361]
      body[8]: MethodDefinition[363,398] kind="get"
        key: Identifier[367,371] name="area"
        value: FunctionExpression[371,398]
          body: BlockStatement[382,398]
            body: ReturnStatement[386,395]
              argument: Literal[393,394] value=1 raw="1"
      body[9]: MethodDefinition[407,448] kind="method"
        key: Identifier[414,419] name="items"
        value: FunctionExpression[419,448] generator async
          body: BlockStatement[446,448]
      body[10]: PropertyDefinition[450,468] static
        key: Identifier[458,463] name="field"
        value: Literal[466,467] value=1 raw="1"
      body[11]: MethodDefinition[470,518] kind="method"
        key: Identifier[470,476] name="method"
        value: FunctionExpression[476,518]
          params: AssignmentPattern[477,488]
            left: Identifier[477,482] name="label"
            right: TemplateLiteral[485,488]
              quasis: TemplateElement[486,487] value={"raw":"x","cooked":"x"} tail
          body: BlockStatement[498,518]
            body: ReturnStatement[502,515]
              argument: Identifier[509,514] name="label"
      body[12]: MethodDefinition[527,572] kind="method"
        key: Identifier[527,530] name="get"
        value: FunctionExpression[530,572]
          body: BlockStatement[551,572]
            body: ReturnStatement[555,569]
              argument: ArrayExpression[562,568]
                elements[0]: Literal[563,564] value=1 raw="1"
                elements[1]: Literal[566,567] value=2 raw="2"
  body[1]: ExportDefaultDeclaration[575,596]
    declaration: Identifier[590,595] name="Shape"
```

## prints {"mode":"beautify"}: code

```
class Shape {
  size() {
    return 1;
  }
  static make() {
    return new Shape();
  }
  label="shape";
  draw() {}
  static #count=0;
  quoted() {
    return "q";
  }
  [Symbol.iterator]() {
    return [][Symbol.iterator]();
  }
  static {}
  get area() {
    return 1;
  }
  async *items() {}
  static field=1;
  method(label = `x`) {
    return label;
  }
  get() {
    return [1, 2];
  }
}
export default Shape;
```

## prints {"mode":"minify"}: code

```
class Shape{size(){return 1}static make(){return new Shape}label="shape";draw(){}static#count=0;quoted(){return"q"}[Symbol.iterator](){return[][Symbol.iterator]()}static{}get area(){return 1}async*items(){}static field=1;method(label=`x`){return label}get(){return[1,2]}}export default Shape;
```

## prints {"mode":"copy"}: code

```
class Shape {
	;         size()         {
		return 1;
	}
	;      static make()        {
		return new Shape();
	}
	;                label         = "shape";
	;                      
	;         draw() {}
	static #count = 0;
	;      "quoted"()         {
		return "q";
	}
	;      [Symbol.iterator]()                   {
		return [][Symbol.iterator]();
	}
	static {}
	get area()         {
		return 1;
	}
	;      async *items()                         {}
	static
	field = 1;
	method(label = `x`)         {
		return label;
	}
	;      get()                   {
		return [1, 2];
	}
}
export default Shape;

```

## writes TypeScript's nodes: tree

```
Program[0,597] sourceType="module"
  body[0]: ClassDeclaration[0,574]
    id: Identifier[6,11] name="Shape"
    body: ClassBody[12,574]
      body[0]: MethodDefinition[15,56] kind="method" accessibility="protected"
        key: Identifier[25,29] name="size"
        value: FunctionExpression[29,56]
          returnType: TSTypeAnnotation[31,39]
            typeAnnotation: TSNumberKeyword[33,39]
          body: BlockStatement[40,56]
            body: ReturnStatement[44,53]
              argument: Literal[51,52] value=1 raw="1"
      body[1]: MethodDefinition[58,112] static kind="method" accessibility="public"
        key: Identifier[72,76] name="make"
        value: FunctionExpression[76,112]
          returnType: TSTypeAnnotation[78,85]
            typeAnnotation: TSTypeReference[80,85]
              typeName: Identifier[80,85] name="Shape"
          body: BlockStatement[86,112]
            body: ReturnStatement[90,109]
              argument: NewExpression[97,108]
                callee: Identifier[101,106] name="Shape"
      body[2]: PropertyDefinition[114,155] readonly accessibility="private"
        key: Identifier[131,136] name="label"
        typeAnnotation: TSTypeAnnotation[136,144]
          typeAnnotation: TSStringKeyword[138,144]
        value: Literal[147,154] value="shape" raw="\"shape\""
      body[3]: MethodDefinition[157,180] kind="method" accessibility="protected"
        key: Identifier[167,171] name="draw"
        value: TSEmptyBodyFunctionExpression[171,180]
          returnType: TSTypeAnnotation[173,179]
            typeAnnotation: TSVoidKeyword[175,179]
      body[4]: MethodDefinition[182,201] kind="method" accessibility="protected"
        key: Identifier[192,196] name="draw"
        value: FunctionExpression[196,201]
          body: BlockStatement[199,201]
      body[5]: PropertyDefinition[203,221] static
        key: PrivateIdentifier[210,216] name="count"
        value: Literal[219,220] value=0 raw="0"
      body[6]: MethodDefinition[223,267] kind="method" accessibility="public"
        key: Literal[230,238] value="quoted" raw="\"quoted\""
        value: FunctionExpression[238,267]
          returnType: TSTypeAnnotation[240,248]
            typeAnnotation: TSStringKeyword[242,248]
          body: BlockStatement[249,267]
            body: ReturnStatement[253,264]
              argument: Literal[260,263] value="q" raw="\"q\""
      body[7]: MethodDefinition[269,350] computed kind="method" accessibility="public"
        key: MemberExpression[277,292]
          object: Identifier[277,283] name="Symbol"
          property: Identifier[284,292] name="iterator"
        value: FunctionExpression[293,350]
          returnType: TSTypeAnnotation[295,313]
            typeAnnotation: TSTypeReference[297,313]
              typeName: Identifier[297,305] name="Iterator"
              typeArguments: TSTypeParameterInstantiation[305,313]
                params: TSNumberKeyword[306,312]
          body: BlockStatement[314,350]
            body: ReturnStatement[318,347]
              argument: CallExpression[325,346]
                callee: MemberExpression[325,344] computed
                  object: ArrayExpression[325,327]
                  property: MemberExpression[328,343]
                    object: Identifier[328,334] name="Symbol"
                    property: Identifier[335,343] name="iterator"
      body[8]: StaticBlock[352,361]
      body[9]: MethodDefinition[363,398] kind="get"
        key: Identifier[367,371] name="area"
        value: FunctionExpression[371,398]
          returnType: TSTypeAnnotation[373,381]
            typeAnnotation: TSNumberKeyword[375,381]
          body: BlockStatement[382,398]
            body: ReturnStatement[386,395]
              argument: Literal[393,394] value=1 raw="1"
      body[10]: MethodDefinition[400,448] kind="method" accessibility="public"
        key: Identifier[414,419] name="items"
        value: FunctionExpression[419,448] generator async
          returnType: TSTypeAnnotation[421,445]
            typeAnnotation: TSTypeReference[423,445]
              typeName: Identifier[423,437] name="AsyncGenerator"
              typeArguments: TSTypeParameterInstantiation[437,445]
                params: TSNumberKeyword[438,444]
          body: BlockStatement[446,448]
      body[11]: PropertyDefinition[450,468] static
        key: Identifier[458,463] name="field"
        value: Literal[466,467] value=1 raw="1"
      body[12]: MethodDefinition[470,518] kind="method"
        key: Identifier[470,476] name="method"
        value: FunctionExpression[476,518]
          params: AssignmentPattern[477,488]
            left: Identifier[477,482] name="label"
            right: TemplateLiteral[485,488]
              quasis: TemplateElement[486,487] value={"raw":"x","cooked":"x"} tail
          returnType: TSTypeAnnotation[489,497]
            typeAnnotation: TSStringKeyword[491,497]
          body: BlockStatement[498,518]
            body: ReturnStatement[502,515]
              argument: Identifier[509,514] name="label"
      body[13]: MethodDefinition[520,572] kind="method" accessibility="public"
        key: Identifier[527,530] name="get"
        value: FunctionExpression[530,572]
          returnType: TSTypeAnnotation[532,550]
            typeAnnotation: TSTupleType[534,550]
              elementTypes[0]: TSNumberKeyword[535,541]
              elementTypes[1]: TSNumberKeyword[543,549]
          body: BlockStatement[551,572]
            body: ReturnStatement[555,569]
              argument: ArrayExpression[562,568]
                elements[0]: Literal[563,564] value=1 raw="1"
                elements[1]: Literal[566,567] value=2 raw="2"
  body[1]: ExportDefaultDeclaration[575,596] exportKind="value"
    declaration: Identifier[590,595] name="Shape"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Shape {
  protected size(): number {
    return 1;
  }
  public static make(): Shape {
    return new Shape();
  }
  private readonly label: string = "shape";
  protected draw(): void;
  protected draw() {}
  static #count = 0;
  public quoted(): string {
    return "q";
  }
  public [Symbol.iterator](): Iterator<number> {
    return [][Symbol.iterator]();
  }
  static {}
  get area(): number {
    return 1;
  }
  public async *items(): AsyncGenerator<number> {}
  static field = 1;
  method(label = `x`): string {
    return label;
  }
  public get(): [number, number] {
    return [1, 2];
  }
}
export default Shape;
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Shape{protected size():number{return 1}public static make():Shape{return new Shape}private readonly label:string="shape";protected draw():void;protected draw(){}static#count=0;public quoted():string{return"q"}public[Symbol.iterator]():Iterator<number>{return[][Symbol.iterator]()}static{}get area():number{return 1}public async*items():AsyncGenerator<number>{}static field=1;method(label=`x`):string{return label}public get():[number,number]{return[1,2]}}export default Shape;
```
