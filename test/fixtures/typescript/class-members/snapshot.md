## blanks: code

```
class Point    extends Base                                                  {
	;                                     
	;       x         = 0;
	;         y         ;
	;      z         ;
	;        w = 1;
	static          origin = new Point();
	;       static count         = 0;
	;        name = "point";
	;                      
	;                              
	#secret         ;
	#definite         ;
	;      constructor(x         ) {
		super();
	}
	;      get length()         {
		return 0;
	}
	;         set length(value        ) {}
	;       async *items   (                value   )                    {}
	optional ()       {}
	static {
		Point.count = 1;
	}
}

```

## tokenizes: tokens

```
class[0,5] name[6,11] extends[15,22] name[23,27] {[77,78] ;[80,81] ;[120,121] name[128,129] =[138,139] num[140,141] ;[141,142] ;[144,145] name[154,155] ;[164,165] ;[167,168] name[174,175] ;[184,185] ;[187,188] name[196,197] =[198,199] num[200,201] ;[201,202] name[204,210] name[220,226] =[227,228] new[229,232] name[233,238] ([238,239] )[239,240] ;[240,241] ;[243,244] name[251,257] name[258,263] =[272,273] num[274,275] ;[275,276] ;[278,279] name[287,291] =[292,293] string[294,301|295,300]="point" ;[301,302] ;[304,305] ;[329,330] privateId[362,369|363,369]="secret" ;[378,379] privateId[381,390|382,390]="definite" ;[399,400] ;[402,403] name[409,420] ([420,421] name[421,422] )[431,432] {[433,434] super[437,442] ([442,443] )[443,444] ;[444,445] }[447,448] ;[450,451] name[457,460] name[461,467] ([467,468] )[468,469] {[478,479] return[482,488] num[489,490] ;[490,491] }[493,494] ;[496,497] name[506,509] name[510,516] ([516,517] name[517,522] )[530,531] {[532,533] }[533,534] ;[536,537] name[544,549] *[550,551] name[551,556] ([559,560] name[576,581] )[584,585] {[605,606] }[606,607] name[609,617] ([618,619] )[619,620] {[627,628] }[628,629] name[631,637] {[638,639] name[642,647] .[647,648] name[648,653] =[654,655] num[656,657] ;[657,658] }[660,661] }[662,663] end=664
```

## parses: tree

```
Program[0,664] sourceType="module"
  body: ClassDeclaration[0,663]
    id: Identifier[6,11] name="Point"
    superClass: Identifier[23,27] name="Base"
    body: ClassBody[77,663]
      body[0]: PropertyDefinition[128,142]
        key: Identifier[128,129] name="x"
        value: Literal[140,141] value=0 raw="0"
      body[1]: PropertyDefinition[154,165]
        key: Identifier[154,155] name="y"
      body[2]: PropertyDefinition[174,185]
        key: Identifier[174,175] name="z"
      body[3]: PropertyDefinition[196,202]
        key: Identifier[196,197] name="w"
        value: Literal[200,201] value=1 raw="1"
      body[4]: PropertyDefinition[204,241] static
        key: Identifier[220,226] name="origin"
        value: NewExpression[229,240]
          callee: Identifier[233,238] name="Point"
      body[5]: PropertyDefinition[251,276] static
        key: Identifier[258,263] name="count"
        value: Literal[274,275] value=0 raw="0"
      body[6]: PropertyDefinition[287,302]
        key: Identifier[287,291] name="name"
        value: Literal[294,301] value="point" raw="\"point\""
      body[7]: PropertyDefinition[362,379]
        key: PrivateIdentifier[362,369] name="secret"
      body[8]: PropertyDefinition[381,400]
        key: PrivateIdentifier[381,390] name="definite"
      body[9]: MethodDefinition[409,448] kind="constructor"
        key: Identifier[409,420] name="constructor"
        value: FunctionExpression[420,448]
          params: Identifier[421,422] name="x"
          body: BlockStatement[433,448]
            body: ExpressionStatement[437,445]
              expression: CallExpression[437,444]
                callee: Super[437,442]
      body[10]: MethodDefinition[457,494] kind="get"
        key: Identifier[461,467] name="length"
        value: FunctionExpression[467,494]
          body: BlockStatement[478,494]
            body: ReturnStatement[482,491]
              argument: Literal[489,490] value=0 raw="0"
      body[11]: MethodDefinition[506,534] kind="set"
        key: Identifier[510,516] name="length"
        value: FunctionExpression[516,534]
          params: Identifier[517,522] name="value"
          body: BlockStatement[532,534]
      body[12]: MethodDefinition[544,607] kind="method"
        key: Identifier[551,556] name="items"
        value: FunctionExpression[559,607] generator async
          params: Identifier[576,581] name="value"
          body: BlockStatement[605,607]
      body[13]: MethodDefinition[609,629] kind="method"
        key: Identifier[609,617] name="optional"
        value: FunctionExpression[618,629]
          body: BlockStatement[627,629]
      body[14]: StaticBlock[631,661]
        body: ExpressionStatement[642,658]
          expression: AssignmentExpression[642,657] operator="="
            left: MemberExpression[642,653]
              object: Identifier[642,647] name="Point"
              property: Identifier[648,653] name="count"
            right: Literal[656,657] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
class Point extends Base {
  x=0;
  y;
  z;
  w=1;
  static origin=new Point();
  static count=0;
  name="point";
  #secret;
  #definite;
  constructor(x) {
    super();
  }
  get length() {
    return 0;
  }
  set length(value) {}
  async* items(value) {}
  optional() {}
  static {
    Point.count = 1;
  }
}
```

## prints {"mode":"minify"}: code

```
class Point extends Base{x=0;y;z;w=1;static origin=new Point;static count=0;name="point";#secret;#definite;constructor(x){super()}get length(){return 0}set length(value){}async*items(value){}optional(){}static{Point.count=1}}
```

## prints {"mode":"copy"}: code

```
class Point    extends Base                                                  {
	;                                     
	;       x         = 0;
	;         y         ;
	;      z         ;
	;        w = 1;
	static          origin = new Point();
	;       static count         = 0;
	;        name = "point";
	;                      
	;                              
	#secret         ;
	#definite         ;
	;      constructor(x         ) {
		super();
	}
	;      get length()         {
		return 0;
	}
	;         set length(value        ) {}
	;       async *items   (                value   )                    {}
	optional ()       {}
	static {
		Point.count = 1;
	}
}

```

## writes TypeScript's nodes: tree

```
Program[0,664] sourceType="module"
  body: ClassDeclaration[0,663]
    id: Identifier[6,11] name="Point"
    typeParameters: TSTypeParameterDeclaration[11,14]
      params: TSTypeParameter[12,13]
        name: Identifier[12,13] name="T"
    superClass: Identifier[23,27] name="Base"
    superTypeArguments: TSTypeParameterInstantiation[27,30]
      params: TSTypeReference[28,29]
        typeName: Identifier[28,29] name="T"
    implements[0]: TSClassImplements[42,62]
      expression: Identifier[42,52] name="Comparable"
      typeArguments: TSTypeParameterInstantiation[52,62]
        params: TSTypeReference[53,61]
          typeName: Identifier[53,58] name="Point"
          typeArguments: TSTypeParameterInstantiation[58,61]
            params: TSTypeReference[59,60]
              typeName: Identifier[59,60] name="T"
    implements[1]: TSClassImplements[64,76]
      expression: Identifier[64,76] name="Serializable"
    body: ClassBody[77,663]
      body[0]: PropertyDefinition[80,118] readonly declare
        key: Identifier[97,102] name="brand"
        typeAnnotation: TSTypeAnnotation[102,117]
          typeAnnotation: TSTypeOperator[104,117] operator="unique"
            typeAnnotation: TSSymbolKeyword[111,117]
      body[1]: PropertyDefinition[120,142] accessibility="private"
        key: Identifier[128,129] name="x"
        typeAnnotation: TSTypeAnnotation[129,137]
          typeAnnotation: TSNumberKeyword[131,137]
        value: Literal[140,141] value=0 raw="0"
      body[2]: PropertyDefinition[144,165] optional accessibility="protected"
        key: Identifier[154,155] name="y"
        typeAnnotation: TSTypeAnnotation[156,164]
          typeAnnotation: TSNumberKeyword[158,164]
      body[3]: PropertyDefinition[167,185] definite accessibility="public"
        key: Identifier[174,175] name="z"
        typeAnnotation: TSTypeAnnotation[176,184]
          typeAnnotation: TSNumberKeyword[178,184]
      body[4]: PropertyDefinition[187,202] readonly
        key: Identifier[196,197] name="w"
        value: Literal[200,201] value=1 raw="1"
      body[5]: PropertyDefinition[204,241] static readonly
        key: Identifier[220,226] name="origin"
        value: NewExpression[229,240]
          callee: Identifier[233,238] name="Point"
      body[6]: PropertyDefinition[243,276] static accessibility="private"
        key: Identifier[258,263] name="count"
        typeAnnotation: TSTypeAnnotation[263,271]
          typeAnnotation: TSNumberKeyword[265,271]
        value: Literal[274,275] value=0 raw="0"
      body[7]: PropertyDefinition[278,302] override
        key: Identifier[287,291] name="name"
        value: Literal[294,301] value="point" raw="\"point\""
      body[8]: TSIndexSignature[304,327]
        parameters: Identifier[305,316] name="key"
          typeAnnotation: TSTypeAnnotation[308,316]
            typeAnnotation: TSStringKeyword[310,316]
        typeAnnotation: TSTypeAnnotation[317,326]
          typeAnnotation: TSUnknownKeyword[319,326]
      body[9]: TSIndexSignature[329,360] static
        parameters: Identifier[337,350] name="other"
          typeAnnotation: TSTypeAnnotation[342,350]
            typeAnnotation: TSNumberKeyword[344,350]
        typeAnnotation: TSTypeAnnotation[351,359]
          typeAnnotation: TSStringKeyword[353,359]
      body[10]: PropertyDefinition[362,379] optional
        key: PrivateIdentifier[362,369] name="secret"
        typeAnnotation: TSTypeAnnotation[370,378]
          typeAnnotation: TSStringKeyword[372,378]
      body[11]: PropertyDefinition[381,400] definite
        key: PrivateIdentifier[381,390] name="definite"
        typeAnnotation: TSTypeAnnotation[391,399]
          typeAnnotation: TSNumberKeyword[393,399]
      body[12]: MethodDefinition[402,448] kind="constructor" accessibility="public"
        key: Identifier[409,420] name="constructor"
        value: FunctionExpression[420,448]
          params: Identifier[421,431] name="x" optional
            typeAnnotation: TSTypeAnnotation[423,431]
              typeAnnotation: TSNumberKeyword[425,431]
          body: BlockStatement[433,448]
            body: ExpressionStatement[437,445]
              expression: CallExpression[437,444]
                callee: Super[437,442]
      body[13]: MethodDefinition[450,494] kind="get" accessibility="public"
        key: Identifier[461,467] name="length"
        value: FunctionExpression[467,494]
          returnType: TSTypeAnnotation[469,477]
            typeAnnotation: TSNumberKeyword[471,477]
          body: BlockStatement[478,494]
            body: ReturnStatement[482,491]
              argument: Literal[489,490] value=0 raw="0"
      body[14]: MethodDefinition[496,534] kind="set" accessibility="protected"
        key: Identifier[510,516] name="length"
        value: FunctionExpression[516,534]
          params: Identifier[517,530] name="value"
            typeAnnotation: TSTypeAnnotation[522,530]
              typeAnnotation: TSNumberKeyword[524,530]
          body: BlockStatement[532,534]
      body[15]: MethodDefinition[536,607] kind="method" accessibility="private"
        key: Identifier[551,556] name="items"
        value: FunctionExpression[556,607] generator async
          typeParameters: TSTypeParameterDeclaration[556,559]
            params: TSTypeParameter[557,558]
              name: Identifier[557,558] name="U"
          params[0]: Identifier[560,574] name="this"
            typeAnnotation: TSTypeAnnotation[564,574]
              typeAnnotation: TSTypeReference[566,574]
                typeName: Identifier[566,571] name="Point"
                typeArguments: TSTypeParameterInstantiation[571,574]
                  params: TSTypeReference[572,573]
                    typeName: Identifier[572,573] name="T"
          params[1]: Identifier[576,584] name="value"
            typeAnnotation: TSTypeAnnotation[581,584]
              typeAnnotation: TSTypeReference[583,584]
                typeName: Identifier[583,584] name="U"
          returnType: TSTypeAnnotation[585,604]
            typeAnnotation: TSTypeReference[587,604]
              typeName: Identifier[587,601] name="AsyncGenerator"
              typeArguments: TSTypeParameterInstantiation[601,604]
                params: TSTypeReference[602,603]
                  typeName: Identifier[602,603] name="U"
          body: BlockStatement[605,607]
      body[16]: MethodDefinition[609,629] optional kind="method"
        key: Identifier[609,617] name="optional"
        value: FunctionExpression[618,629]
          returnType: TSTypeAnnotation[620,626]
            typeAnnotation: TSVoidKeyword[622,626]
          body: BlockStatement[627,629]
      body[17]: StaticBlock[631,661]
        body: ExpressionStatement[642,658]
          expression: AssignmentExpression[642,657] operator="="
            left: MemberExpression[642,653]
              object: Identifier[642,647] name="Point"
              property: Identifier[648,653] name="count"
            right: Literal[656,657] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Point<T> extends Base<T> implements Comparable<Point<T>>, Serializable {
  declare readonly brand: unique symbol;
  private x: number = 0;
  protected y?: number;
  public z!: number;
  readonly w = 1;
  static readonly origin = new Point();
  private static count: number = 0;
  override name = "point";
  [key: string]: unknown;
  static [other: number]: string;
  #secret?: string;
  #definite!: number;
  public constructor(x?: number) {
    super();
  }
  public get length(): number {
    return 0;
  }
  protected set length(value: number) {}
  private async* items<U>(this: Point<T>, value: U): AsyncGenerator<U> {}
  optional?(): void {}
  static {
    Point.count = 1;
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Point<T>extends Base<T>implements Comparable<Point<T>>,Serializable{declare readonly brand:unique symbol;private x:number=0;protected y?:number;public z!:number;readonly w=1;static readonly origin=new Point;private static count:number=0;override name="point";[key:string]:unknown;static[other:number]:string;#secret?:string;#definite!:number;public constructor(x?:number){super()}public get length():number{return 0}protected set length(value:number){}private async*items<U>(this:Point<T>,value:U):AsyncGenerator<U>{}optional?():void{}static{Point.count=1}}
```
