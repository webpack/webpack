## tokenizes: tokens

```
export[0,6] var[7,10] name[11,16] =[17,18] num[19,20] ;[20,21] export[22,28] var[29,32] name[33,39] =[40,41] name[42,47] +/-[48,49] num[50,51] ;[51,52] export[53,59] const[60,65] name[66,71] =[72,73] name[74,80] +/-[81,82] num[83,84] ;[84,85] export[86,92] const[93,98] name[99,105] =[106,107] [[108,109] name[109,114] ][114,115] ;[115,116] comment[117,128|119,126|117,119]/* export[129,135] const[136,141] name[142,147] =[148,149] num[150,151] ;[151,152] export[153,159] const[160,165] {[166,167] name[168,173] }[174,175] =[176,177] {[178,179] name[180,185] :[185,186] num[187,188] }[189,190] ;[190,191] export[192,198] name[199,202] name[203,212] =[213,214] num[215,216] ;[216,217] export[218,224] name[225,228] name[229,238] =[239,240] num[241,242] ;[242,243] export[244,250] name[251,254] name[255,262] =[263,264] num[265,266] ;[266,267] name[268,275] ++/--[275,277] ;[277,278] name[279,286] .[286,287] name[287,290] ([290,291] name[291,296] ,[296,297] name[298,304] ,[304,305] name[306,311] ,[311,312] name[313,319] ,[319,320] name[321,326] ,[326,327] name[328,333] ,[333,334] name[335,344] ,[344,345] name[346,355] ,[355,356] name[357,364] )[364,365] ;[365,366] end=367
```

## parses: tree

```
Program[0,367] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="var"
      declarations: VariableDeclarator[11,20]
        id: Identifier[11,16] name="first"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,52]
    declaration: VariableDeclaration[29,52] kind="var"
      declarations: VariableDeclarator[33,51]
        id: Identifier[33,39] name="second"
        init: BinaryExpression[42,51] operator="+"
          left: Identifier[42,47] name="first"
          right: Literal[50,51] value=1 raw="1"
  body[2]: ExportNamedDeclaration[53,85]
    declaration: VariableDeclaration[60,85] kind="const"
      declarations: VariableDeclarator[66,84]
        id: Identifier[66,71] name="third"
        init: BinaryExpression[74,84] operator="+"
          left: Identifier[74,80] name="second"
          right: Literal[83,84] value=1 raw="1"
  body[3]: ExportNamedDeclaration[86,116]
    declaration: VariableDeclaration[93,116] kind="const"
      declarations: VariableDeclarator[99,115]
        id: Identifier[99,105] name="fourth"
        init: ArrayExpression[108,115]
          elements: Identifier[109,114] name="third"
  body[4]: ExportNamedDeclaration[129,152]
    declaration: VariableDeclaration[136,152] kind="const"
      declarations: VariableDeclarator[142,151]
        id: Identifier[142,147] name="fifth"
        init: Literal[150,151] value=5 raw="5"
  body[5]: ExportNamedDeclaration[153,191]
    declaration: VariableDeclaration[160,191] kind="const"
      declarations: VariableDeclarator[166,190]
        id: ObjectPattern[166,175]
          properties: Property[168,173] shorthand kind="init"
            key: Identifier[168,173] name="sixth"
            value: Identifier[168,173] name="sixth"
        init: ObjectExpression[178,190]
          properties: Property[180,188] kind="init"
            key: Identifier[180,185] name="sixth"
            value: Literal[187,188] value=6 raw="6"
  body[6]: ExportNamedDeclaration[192,217]
    declaration: VariableDeclaration[199,217] kind="let"
      declarations: VariableDeclarator[203,216]
        id: Identifier[203,212] name="sharedOne"
        init: Literal[215,216] value=1 raw="1"
  body[7]: ExportNamedDeclaration[218,243]
    declaration: VariableDeclaration[225,243] kind="let"
      declarations: VariableDeclarator[229,242]
        id: Identifier[229,238] name="sharedTwo"
        init: Literal[241,242] value=2 raw="2"
  body[8]: ExportNamedDeclaration[244,267]
    declaration: VariableDeclaration[251,267] kind="let"
      declarations: VariableDeclarator[255,266]
        id: Identifier[255,262] name="mutable"
        init: Literal[265,266] value=7 raw="7"
  body[9]: ExpressionStatement[268,278]
    expression: UpdateExpression[268,277] operator="++"
      argument: Identifier[268,275] name="mutable"
  body[10]: ExpressionStatement[279,366]
    expression: CallExpression[279,365]
      callee: MemberExpression[279,290]
        object: Identifier[279,286] name="console"
        property: Identifier[287,290] name="log"
      arguments[0]: Identifier[291,296] name="first"
      arguments[1]: Identifier[298,304] name="second"
      arguments[2]: Identifier[306,311] name="third"
      arguments[3]: Identifier[313,319] name="fourth"
      arguments[4]: Identifier[321,326] name="fifth"
      arguments[5]: Identifier[328,333] name="sixth"
      arguments[6]: Identifier[335,344] name="sharedOne"
      arguments[7]: Identifier[346,355] name="sharedTwo"
      arguments[8]: Identifier[357,364] name="mutable"
```

## prints {"mode":"beautify"}: code

```
export var first = 1;
export var second = first + 1;
export const third = second + 1;
export const fourth = [third];
export const fifth = 5;
export const { sixth } = { sixth: 6 };
export let sharedOne = 1;
export let sharedTwo = 2;
export let mutable = 7;
mutable++;
console.log(
  first,
  second,
  third,
  fourth,
  fifth,
  sixth,
  sharedOne,
  sharedTwo,
  mutable
);
```

## prints {"mode":"minify"}: code

```
export var first=1;export var second=first+1;export const third=second+1;export const fourth=[third];export const fifth=5;export const{sixth}={sixth:6};export let sharedOne=1;export let sharedTwo=2;export let mutable=7;mutable++;console.log(first,second,third,fourth,fifth,sixth,sharedOne,sharedTwo,mutable);
```

## prints {"mode":"minify","module":true,"compress":{"toplevel":false},"mangle":false}: code

```
export var first=1,second=first+1;export const third=second+1;export const fourth=[third];
/*! kept */
export const fifth=5;export const{sixth}={sixth:6};export let sharedOne=1;export let sharedTwo=2,mutable=7;mutable++,console.log(first,second,third,fourth,5,sixth,1,2,mutable);
```

## prints {"mode":"copy"}: code

```
export var first = 1;
export var second = first + 1;
export const third = second + 1;
export const fourth = [third];
/*! kept */
export const fifth = 5;
export const { sixth } = { sixth: 6 };
export let sharedOne = 1;
export let sharedTwo = 2;
export let mutable = 7;
mutable++;
console.log(first, second, third, fourth, fifth, sixth, sharedOne, sharedTwo, mutable);

```
