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
