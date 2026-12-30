## blanks: code

```
         class Shape    extends Base.Inner                         {
	;       a        ;
	;         static          b          = 1;
	;                  
	static #d   ;
	;                  
	;                                  
	;                  
	;                   
	;                        
	;                             
	;             
	constructor(x    ) { super(); }
	async *h   (x   )                    {}
	;                                
	static          i()       {}
	;          
	#j(x ) {}
	readonly; declare; abstract; static; public() {}
	static { let y   ; }
}
;                                                                     
class Called extends mixin   (Base) {}
const instantiated = new Map                     , made = new Box   ();
const chain = a?.b .c   (), other = (a?.b) .c, whole = a?.   (b), tagged = tag   `x`;
const reference = make   , optional = make   ?.();
export default          class {}

```

## writes TypeScript's nodes: tree

```
Program[0,933] sourceType="module"
  body[0]: ClassDeclaration[0,580] abstract
    id: Identifier[15,20] name="Shape"
    typeParameters: TSTypeParameterDeclaration[20,23]
      params: TSTypeParameter[21,22]
        name: Identifier[21,22] name="T"
    superClass: MemberExpression[32,42]
      object: Identifier[32,36] name="Base"
      property: Identifier[37,42] name="Inner"
    superTypeArguments: TSTypeParameterInstantiation[42,45]
      params: TSTypeReference[43,44]
        typeName: Identifier[43,44] name="T"
    implements[0]: TSClassImplements[57,58]
      expression: Identifier[57,58] name="A"
    implements[1]: TSClassImplements[60,66]
      expression: MemberExpression[60,63]
        object: Identifier[60,61] name="B"
        property: Identifier[62,63] name="C"
      typeArguments: TSTypeParameterInstantiation[63,66]
        params: TSTypeReference[64,65]
          typeName: Identifier[64,65] name="T"
    body: ClassBody[67,580]
      body[0]: PropertyDefinition[70,88] accessibility="private"
        key: Identifier[78,79] name="a"
        typeAnnotation: TSTypeAnnotation[79,87]
          typeAnnotation: TSStringKeyword[81,87]
      body[1]: PropertyDefinition[90,131] optional static readonly accessibility="protected"
        key: Identifier[116,117] name="b"
        typeAnnotation: TSTypeAnnotation[118,126]
          typeAnnotation: TSNumberKeyword[120,126]
        value: Literal[129,130] value=1 raw="1"
      body[2]: PropertyDefinition[133,152] definite declare
        key: Identifier[141,142] name="c"
        typeAnnotation: TSTypeAnnotation[143,151]
          typeAnnotation: TSStringKeyword[145,151]
      body[3]: PropertyDefinition[154,167] static
        key: PrivateIdentifier[161,163] name="d"
        typeAnnotation: TSTypeAnnotation[163,166]
          typeAnnotation: TSTypeReference[165,166]
            typeName: Identifier[165,166] name="T"
      body[4]: TSIndexSignature[169,188]
        parameters: Identifier[170,181] name="key"
          typeAnnotation: TSTypeAnnotation[173,181]
            typeAnnotation: TSStringKeyword[175,181]
        typeAnnotation: TSTypeAnnotation[182,187]
          typeAnnotation: TSAnyKeyword[184,187]
      body[5]: TSIndexSignature[190,225] static readonly
        parameters: Identifier[207,218] name="key"
          typeAnnotation: TSTypeAnnotation[210,218]
            typeAnnotation: TSStringKeyword[212,218]
        typeAnnotation: TSTypeAnnotation[219,224]
          typeAnnotation: TSAnyKeyword[221,224]
      body[6]: TSAbstractPropertyDefinition[227,246]
        key: Identifier[236,237] name="e"
        typeAnnotation: TSTypeAnnotation[237,245]
          typeAnnotation: TSStringKeyword[239,245]
      body[7]: TSAbstractMethodDefinition[248,268] kind="get"
        key: Identifier[261,262] name="f"
        value: TSEmptyBodyFunctionExpression[262,268]
          returnType: TSTypeAnnotation[264,267]
            typeAnnotation: TSTypeReference[266,267]
              typeName: Identifier[266,267] name="T"
      body[8]: TSAbstractMethodDefinition[270,295] kind="set"
        key: Identifier[283,284] name="f"
        value: TSEmptyBodyFunctionExpression[284,295]
          params: Identifier[285,293] name="value"
            typeAnnotation: TSTypeAnnotation[290,293]
              typeAnnotation: TSTypeReference[292,293]
                typeName: Identifier[292,293] name="T"
      body[9]: TSAbstractMethodDefinition[297,327] optional kind="method" accessibility="protected"
        key: Identifier[316,317] name="g"
        value: TSEmptyBodyFunctionExpression[318,327]
          returnType: TSTypeAnnotation[320,326]
            typeAnnotation: TSVoidKeyword[322,326]
      body[10]: MethodDefinition[329,343] kind="constructor"
        key: Identifier[329,340] name="constructor"
        value: TSEmptyBodyFunctionExpression[340,343]
      body[11]: MethodDefinition[345,376] kind="constructor"
        key: Identifier[345,356] name="constructor"
        value: FunctionExpression[356,376]
          params: Identifier[357,362] name="x" optional
            typeAnnotation: TSTypeAnnotation[359,362]
              typeAnnotation: TSTypeReference[361,362]
                typeName: Identifier[361,362] name="T"
          body: BlockStatement[364,376]
            body: ExpressionStatement[366,374]
              expression: CallExpression[366,373]
                callee: Super[366,371]
      body[12]: MethodDefinition[378,417] kind="method"
        key: Identifier[385,386] name="h"
        value: FunctionExpression[386,417] generator async
          typeParameters: TSTypeParameterDeclaration[386,389]
            params: TSTypeParameter[387,388]
              name: Identifier[387,388] name="U"
          params: Identifier[390,394] name="x"
            typeAnnotation: TSTypeAnnotation[391,394]
              typeAnnotation: TSTypeReference[393,394]
                typeName: Identifier[393,394] name="U"
          returnType: TSTypeAnnotation[395,414]
            typeAnnotation: TSTypeReference[397,414]
              typeName: Identifier[397,411] name="AsyncGenerator"
              typeArguments: TSTypeParameterInstantiation[411,414]
                params: TSTypeReference[412,413]
                  typeName: Identifier[412,413] name="U"
          body: BlockStatement[415,417]
      body[13]: MethodDefinition[419,452] static override kind="method"
        key: Identifier[435,436] name="i"
        value: TSEmptyBodyFunctionExpression[436,452]
          params: Identifier[437,444] name="this"
            typeAnnotation: TSTypeAnnotation[441,444]
              typeAnnotation: TSTypeReference[443,444]
                typeName: Identifier[443,444] name="T"
          returnType: TSTypeAnnotation[445,451]
            typeAnnotation: TSVoidKeyword[447,451]
      body[14]: MethodDefinition[454,482] static override kind="method"
        key: Identifier[470,471] name="i"
        value: FunctionExpression[471,482]
          returnType: TSTypeAnnotation[473,479]
            typeAnnotation: TSVoidKeyword[475,479]
          body: BlockStatement[480,482]
      body[15]: MethodDefinition[484,495] kind="method"
        key: PrivateIdentifier[484,486] name="j"
        value: TSEmptyBodyFunctionExpression[486,495]
          returnType: TSTypeAnnotation[488,494]
            typeAnnotation: TSVoidKeyword[490,494]
      body[16]: MethodDefinition[497,506] kind="method"
        key: PrivateIdentifier[497,499] name="j"
        value: FunctionExpression[499,506]
          params: Identifier[500,502] name="x" optional
          body: BlockStatement[504,506]
      body[17]: PropertyDefinition[508,517]
        key: Identifier[508,516] name="readonly"
      body[18]: PropertyDefinition[518,526]
        key: Identifier[518,525] name="declare"
      body[19]: PropertyDefinition[527,536]
        key: Identifier[527,535] name="abstract"
      body[20]: PropertyDefinition[537,544]
        key: Identifier[537,543] name="static"
      body[21]: MethodDefinition[545,556] kind="method"
        key: Identifier[545,551] name="public"
        value: FunctionExpression[551,556]
          body: BlockStatement[554,556]
      body[22]: StaticBlock[558,578]
        body: VariableDeclaration[567,576] kind="let"
          declarations: VariableDeclarator[571,575]
            id: Identifier[571,575] name="y"
              typeAnnotation: TSTypeAnnotation[572,575]
                typeAnnotation: TSTypeReference[574,575]
                  typeName: Identifier[574,575] name="T"
  body[1]: ClassDeclaration[581,651] declare abstract
    id: Identifier[604,611] name="Ambient"
    body: ClassBody[612,651]
      body[0]: MethodDefinition[614,625] kind="method"
        key: PrivateIdentifier[614,616] name="k"
        value: TSEmptyBodyFunctionExpression[616,625]
          returnType: TSTypeAnnotation[618,624]
            typeAnnotation: TSVoidKeyword[620,624]
      body[1]: MethodDefinition[626,649] kind="constructor"
        key: Identifier[626,637] name="constructor"
        value: TSEmptyBodyFunctionExpression[637,649]
          params: Identifier[638,647] name="x"
            typeAnnotation: TSTypeAnnotation[639,647]
              typeAnnotation: TSStringKeyword[641,647]
  body[2]: ClassDeclaration[652,690]
    id: Identifier[658,664] name="Called"
    superClass: CallExpression[673,687]
      callee: Identifier[673,678] name="mixin"
      typeArguments: TSTypeParameterInstantiation[678,681]
        params: TSTypeReference[679,680]
          typeName: Identifier[679,680] name="T"
      arguments: Identifier[682,686] name="Base"
    body: ClassBody[688,690]
  body[3]: VariableDeclaration[691,762] kind="const"
    declarations[0]: VariableDeclarator[697,740]
      id: Identifier[697,709] name="instantiated"
      init: NewExpression[712,740]
        callee: Identifier[716,719] name="Map"
        typeArguments: TSTypeParameterInstantiation[719,740]
          params[0]: TSStringKeyword[720,726]
          params[1]: TSTypeReference[728,739]
            typeName: Identifier[728,731] name="Set"
            typeArguments: TSTypeParameterInstantiation[731,739]
              params: TSNumberKeyword[732,738]
    declarations[1]: VariableDeclarator[742,761]
      id: Identifier[742,746] name="made"
      init: NewExpression[749,761]
        callee: Identifier[753,756] name="Box"
        typeArguments: TSTypeParameterInstantiation[756,759]
          params: TSTypeReference[757,758]
            typeName: Identifier[757,758] name="T"
  body[4]: VariableDeclaration[763,848] kind="const"
    declarations[0]: VariableDeclarator[769,789]
      id: Identifier[769,774] name="chain"
      init: ChainExpression[777,789]
        expression: CallExpression[777,789]
          callee: MemberExpression[777,784]
            object: TSNonNullExpression[777,782]
              expression: MemberExpression[777,781] optional
                object: Identifier[777,778] name="a"
                property: Identifier[780,781] name="b"
            property: Identifier[783,784] name="c"
          typeArguments: TSTypeParameterInstantiation[784,787]
            params: TSTypeReference[785,786]
              typeName: Identifier[785,786] name="T"
    declarations[1]: VariableDeclarator[791,808]
      id: Identifier[791,796] name="other"
      init: MemberExpression[799,808]
        object: TSNonNullExpression[799,806]
          expression: ChainExpression[800,804]
            expression: MemberExpression[800,804] optional
              object: Identifier[800,801] name="a"
              property: Identifier[803,804] name="b"
        property: Identifier[807,808] name="c"
    declarations[2]: VariableDeclarator[810,827]
      id: Identifier[810,815] name="whole"
      init: ChainExpression[818,827]
        expression: CallExpression[818,827] optional
          callee: Identifier[818,819] name="a"
          typeArguments: TSTypeParameterInstantiation[821,824]
            params: TSTypeReference[822,823]
              typeName: Identifier[822,823] name="T"
          arguments: Identifier[825,826] name="b"
    declarations[3]: VariableDeclarator[829,847]
      id: Identifier[829,835] name="tagged"
      init: TaggedTemplateExpression[838,847]
        tag: Identifier[838,841] name="tag"
        typeArguments: TSTypeParameterInstantiation[841,844]
          params: TSTypeReference[842,843]
            typeName: Identifier[842,843] name="T"
        quasi: TemplateLiteral[844,847]
          quasis: TemplateElement[845,846] value={"raw":"x","cooked":"x"} tail
  body[5]: VariableDeclaration[849,899] kind="const"
    declarations[0]: VariableDeclarator[855,874]
      id: Identifier[855,864] name="reference"
      init: TSInstantiationExpression[867,874]
        expression: Identifier[867,871] name="make"
        typeArguments: TSTypeParameterInstantiation[871,874]
          params: TSTypeReference[872,873]
            typeName: Identifier[872,873] name="T"
    declarations[1]: VariableDeclarator[876,898]
      id: Identifier[876,884] name="optional"
      init: ChainExpression[887,898]
        expression: CallExpression[887,898] optional
          callee: TSInstantiationExpression[887,894]
            expression: Identifier[887,891] name="make"
            typeArguments: TSTypeParameterInstantiation[891,894]
              params: TSTypeReference[892,893]
                typeName: Identifier[892,893] name="T"
  body[6]: ExportDefaultDeclaration[900,932] exportKind="value"
    declaration: ClassDeclaration[915,932] abstract
      body: ClassBody[930,932]
```

## tokenizes: tokens

```
class[9,14] name[15,20] extends[24,31] name[32,36] .[36,37] name[37,42] {[67,68] ;[70,71] name[78,79] ;[87,88] ;[90,91] name[100,106] name[116,117] =[127,128] num[129,130] ;[130,131] ;[133,134] name[154,160] privateId[161,163|162,163]="d" ;[166,167] ;[169,170] ;[190,191] ;[227,228] ;[248,249] ;[270,271] ;[297,298] ;[329,330] name[345,356] ([356,357] name[357,358] )[362,363] {[364,365] super[366,371] ([371,372] )[372,373] ;[373,374] }[375,376] name[378,383] *[384,385] name[385,386] ([389,390] name[390,391] )[394,395] {[415,416] }[416,417] ;[419,420] name[454,460] name[470,471] ([471,472] )[472,473] {[480,481] }[481,482] ;[484,485] privateId[497,499|498,499]="j" ([499,500] name[500,501] )[502,503] {[504,505] }[505,506] name[508,516] ;[516,517] name[518,525] ;[525,526] name[527,535] ;[535,536] name[537,543] ;[543,544] name[545,551] ([551,552] )[552,553] {[554,555] }[555,556] name[558,564] {[565,566] name[567,570] name[571,572] ;[575,576] }[577,578] }[579,580] ;[581,582] class[652,657] name[658,664] extends[665,672] name[673,678] ([681,682] name[682,686] )[686,687] {[688,689] }[689,690] const[691,696] name[697,709] =[710,711] new[712,715] name[716,719] ,[740,741] name[742,746] =[747,748] new[749,752] name[753,756] ([759,760] )[760,761] ;[761,762] const[763,768] name[769,774] =[775,776] name[777,778] ?.[778,780] name[780,781] .[782,783] name[783,784] ([787,788] )[788,789] ,[789,790] name[791,796] =[797,798] ([799,800] name[800,801] ?.[801,803] name[803,804] )[804,805] .[806,807] name[807,808] ,[808,809] name[810,815] =[816,817] name[818,819] ?.[819,821] ([824,825] name[825,826] )[826,827] ,[827,828] name[829,835] =[836,837] name[838,841] `[844,845] template[845,846] `[846,847] ;[847,848] const[849,854] name[855,864] =[865,866] name[867,871] ,[874,875] name[876,884] =[885,886] name[887,891] ?.[894,896] ([896,897] )[897,898] ;[898,899] export[900,906] default[907,914] class[924,929] {[930,931] }[931,932] end=933
```

## parses: tree

```
Program[0,933] sourceType="module"
  body[0]: ClassDeclaration[9,580]
    id: Identifier[15,20] name="Shape"
    superClass: MemberExpression[32,42]
      object: Identifier[32,36] name="Base"
      property: Identifier[37,42] name="Inner"
    body: ClassBody[67,580]
      body[0]: PropertyDefinition[78,88]
        key: Identifier[78,79] name="a"
      body[1]: PropertyDefinition[100,131] static
        key: Identifier[116,117] name="b"
        value: Literal[129,130] value=1 raw="1"
      body[2]: PropertyDefinition[154,167] static
        key: PrivateIdentifier[161,163] name="d"
      body[3]: MethodDefinition[345,376] kind="constructor"
        key: Identifier[345,356] name="constructor"
        value: FunctionExpression[356,376]
          params: Identifier[357,358] name="x"
          body: BlockStatement[364,376]
            body: ExpressionStatement[366,374]
              expression: CallExpression[366,373]
                callee: Super[366,371]
      body[4]: MethodDefinition[378,417] kind="method"
        key: Identifier[385,386] name="h"
        value: FunctionExpression[389,417] generator async
          params: Identifier[390,391] name="x"
          body: BlockStatement[415,417]
      body[5]: MethodDefinition[454,482] static kind="method"
        key: Identifier[470,471] name="i"
        value: FunctionExpression[471,482]
          body: BlockStatement[480,482]
      body[6]: MethodDefinition[497,506] kind="method"
        key: PrivateIdentifier[497,499] name="j"
        value: FunctionExpression[499,506]
          params: Identifier[500,501] name="x"
          body: BlockStatement[504,506]
      body[7]: PropertyDefinition[508,517]
        key: Identifier[508,516] name="readonly"
      body[8]: PropertyDefinition[518,526]
        key: Identifier[518,525] name="declare"
      body[9]: PropertyDefinition[527,536]
        key: Identifier[527,535] name="abstract"
      body[10]: PropertyDefinition[537,544]
        key: Identifier[537,543] name="static"
      body[11]: MethodDefinition[545,556] kind="method"
        key: Identifier[545,551] name="public"
        value: FunctionExpression[551,556]
          body: BlockStatement[554,556]
      body[12]: StaticBlock[558,578]
        body: VariableDeclaration[567,576] kind="let"
          declarations: VariableDeclarator[571,572]
            id: Identifier[571,572] name="y"
  body[1]: ClassDeclaration[652,690]
    id: Identifier[658,664] name="Called"
    superClass: CallExpression[673,687]
      callee: Identifier[673,678] name="mixin"
      arguments: Identifier[682,686] name="Base"
    body: ClassBody[688,690]
  body[2]: VariableDeclaration[691,762] kind="const"
    declarations[0]: VariableDeclarator[697,719]
      id: Identifier[697,709] name="instantiated"
      init: NewExpression[712,719]
        callee: Identifier[716,719] name="Map"
    declarations[1]: VariableDeclarator[742,761]
      id: Identifier[742,746] name="made"
      init: NewExpression[749,761]
        callee: Identifier[753,756] name="Box"
  body[3]: VariableDeclaration[763,848] kind="const"
    declarations[0]: VariableDeclarator[769,789]
      id: Identifier[769,774] name="chain"
      init: ChainExpression[777,789]
        expression: CallExpression[777,789]
          callee: MemberExpression[777,784]
            object: MemberExpression[777,781] optional
              object: Identifier[777,778] name="a"
              property: Identifier[780,781] name="b"
            property: Identifier[783,784] name="c"
    declarations[1]: VariableDeclarator[791,808]
      id: Identifier[791,796] name="other"
      init: MemberExpression[799,808]
        object: ChainExpression[800,804]
          expression: MemberExpression[800,804] optional
            object: Identifier[800,801] name="a"
            property: Identifier[803,804] name="b"
        property: Identifier[807,808] name="c"
    declarations[2]: VariableDeclarator[810,827]
      id: Identifier[810,815] name="whole"
      init: ChainExpression[818,827]
        expression: CallExpression[818,827] optional
          callee: Identifier[818,819] name="a"
          arguments: Identifier[825,826] name="b"
    declarations[3]: VariableDeclarator[829,847]
      id: Identifier[829,835] name="tagged"
      init: TaggedTemplateExpression[838,847]
        tag: Identifier[838,841] name="tag"
        quasi: TemplateLiteral[844,847]
          quasis: TemplateElement[845,846] value={"raw":"x","cooked":"x"} tail
  body[4]: VariableDeclaration[849,899] kind="const"
    declarations[0]: VariableDeclarator[855,871]
      id: Identifier[855,864] name="reference"
      init: Identifier[867,871] name="make"
    declarations[1]: VariableDeclarator[876,898]
      id: Identifier[876,884] name="optional"
      init: ChainExpression[887,898]
        expression: CallExpression[887,898] optional
          callee: Identifier[887,891] name="make"
  body[5]: ExportDefaultDeclaration[900,932]
    declaration: ClassDeclaration[924,932]
      body: ClassBody[930,932]
```

## prints {"mode":"beautify"}: code

```
class Shape extends Base.Inner {
  a;
  static b=1;
  static #d;
  constructor(x) {
    super();
  }
  async* h(x) {}
  static i() {}
  #j(x) {}
  readonly;
  declare;
  abstract;
  static;
  public() {}
  static {
    let y;
  }
}
class Called extends(mixin(Base)){}
const instantiated = new Map(), made = new Box();
const chain = a?.b.c(), other = (a?.b).c, whole = a?.(b), tagged = tag`x`;
const reference = make, optional = make?.();
export default class {}
```

## prints {"mode":"minify"}: code

```
class Shape extends Base.Inner{a;static b=1;static#d;constructor(x){super()}async*h(x){}static i(){}#j(x){}readonly;declare;abstract;static;public(){}static{let y}}class Called extends(mixin(Base)){}const instantiated=new Map,made=new Box;const chain=a?.b.c(),other=(a?.b).c,whole=a?.(b),tagged=tag`x`;const reference=make,optional=make?.();export default class{}
```

## prints {"mode":"copy"}: code

```
         class Shape    extends Base.Inner                         {
	;       a        ;
	;         static          b          = 1;
	;                  
	static #d   ;
	;                  
	;                                  
	;                  
	;                   
	;                        
	;                             
	;             
	constructor(x    ) { super(); }
	async *h   (x   )                    {}
	;                                
	static          i()       {}
	;          
	#j(x ) {}
	readonly; declare; abstract; static; public() {}
	static { let y   ; }
}
;                                                                     
class Called extends mixin   (Base) {}
const instantiated = new Map                     , made = new Box   ();
const chain = a?.b .c   (), other = (a?.b) .c, whole = a?.   (b), tagged = tag   `x`;
const reference = make   , optional = make   ?.();
export default          class {}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
abstract class Shape<T> extends Base.Inner<T> implements A, B.C<T> {
  private a: string;
  protected static readonly b?: number = 1;
  declare c!: string;
  static #d: T;
  [key: string]: any;
  static readonly [key: string]: any;
  abstract e: string;
  abstract get f(): T;
  abstract set f(value: T);
  protected abstract g?(): void;
  constructor();
  constructor(x?: T) {
    super();
  }
  async* h<U>(x: U): AsyncGenerator<U> {}
  static override i(this: T): void;
  static override i(): void {}
  #j(): void;
  #j(x?) {}
  readonly;
  declare;
  abstract;
  static;
  public() {}
  static {
    let y: T;
  }
}
declare abstract class Ambient {
  #k(): void;
  constructor(x: string);
}
class Called extends mixin<T>(Base) {}
const instantiated = new Map<string, Set<number>>(), made = new Box<T>();
const chain = a?.b!.c<T>(),
other = (a?.b)!.c,
whole = a?.<T>(b),
tagged = tag<T>`x`;
const reference = make<T>, optional = (make<T>)?.();
export default abstract class {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
abstract class Shape<T>extends Base.Inner<T>implements A,B.C<T>{private a:string;protected static readonly b?:number=1;declare c!:string;static#d:T;[key:string]:any;static readonly[key:string]:any;abstract e:string;abstract get f():T;abstract set f(value:T);protected abstract g?():void;constructor();constructor(x?:T){super()}async*h<U>(x:U):AsyncGenerator<U>{}static override i(this:T):void;static override i():void{}#j():void;#j(x?){}readonly;declare;abstract;static;public(){}static{let y:T}}declare abstract class Ambient{#k():void;constructor(x:string)}class Called extends mixin<T>(Base){}const instantiated=new Map<string,Set<number>>(),made=new Box<T>();const chain=a?.b!.c<T>(),other=(a?.b)!.c,whole=a?.<T>(b),tagged=tag<T>`x`;const reference=make<T>,optional=(make<T>)?.();export default abstract class{}
```
