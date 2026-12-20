## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] this[16,20] .[20,21] name[21,22] =[23,24] name[25,26] ;[26,27] }[28,29] class[30,35] name[36,37] {[38,39] name[40,51] ([51,52] name[52,53] )[53,54] {[55,56] this[57,61] .[61,62] name[62,63] =[64,65] name[66,67] ;[67,68] }[69,70] }[71,72] class[73,78] name[79,80] {[81,82] }[82,83] name[84,87] .[87,88] name[88,89] =[90,91] new[92,95] name[96,97] ([97,98] num[98,99] ,[99,100] num[101,102] ,[102,103] name[104,105] ([105,106] )[106,107] ,[107,108] num[109,110] )[110,111] ;[111,112] name[113,116] .[116,117] name[117,118] =[119,120] new[121,124] name[125,126] ([126,127] num[127,128] ,[128,129] num[130,131] ,[131,132] [[133,134] name[134,135] ([135,136] )[136,137] ][137,138] ,[138,139] {[140,141] name[142,143] :[143,144] !/~[145,146] name[146,147] ([147,148] )[148,149] }[150,151] ,[151,152] void[153,157] name[158,159] ([159,160] )[160,161] )[161,162] ;[162,163] name[164,167] .[167,168] name[168,169] =[170,171] new[172,175] name[176,177] ([177,178] num[178,179] ,[179,180] num[181,182] )[182,183] ;[183,184] name[185,188] .[188,189] name[189,190] =[191,192] new[193,196] ([197,198] function[198,206] ([207,208] )[208,209] {[210,211] this[212,216] .[216,217] name[217,218] =[219,220] num[221,222] ;[222,223] }[224,225] )[225,226] ([226,227] num[227,228] ,[228,229] num[230,231] )[231,232] ;[232,233] name[234,237] .[237,238] name[238,239] =[240,241] new[242,245] ([246,247] class[247,252] {[253,254] name[255,266] ([266,267] )[267,268] {[269,270] this[271,275] .[275,276] name[276,277] =[278,279] num[280,281] ;[281,282] }[283,284] }[285,286] )[286,287] ([287,288] num[288,289] ,[289,290] num[291,292] )[292,293] ;[293,294] name[295,298] .[298,299] name[299,300] =[301,302] new[303,306] ([307,308] function[308,316] ([317,318] {[318,319] name[320,325] }[326,327] )[327,328] {[329,330] this[331,335] .[335,336] name[336,341] =[342,343] name[344,349] ;[349,350] }[351,352] )[352,353] ([353,354] {[354,355] name[356,361] :[361,362] num[363,364] }[365,366] ,[366,367] num[368,369] ,[369,370] num[371,372] )[372,373] ;[373,374] name[375,378] .[378,379] name[379,380] =[381,382] name[383,384] ;[384,385] name[386,389] .[389,390] name[390,391] =[392,393] name[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="F"
    params: Identifier[11,12] name="a"
    body: BlockStatement[14,29]
      body: ExpressionStatement[16,27]
        expression: AssignmentExpression[16,26] operator="="
          left: MemberExpression[16,22]
            object: ThisExpression[16,20]
            property: Identifier[21,22] name="a"
          right: Identifier[25,26] name="a"
  body[1]: ClassDeclaration[30,72]
    id: Identifier[36,37] name="C"
    body: ClassBody[38,72]
      body: MethodDefinition[40,70] kind="constructor"
        key: Identifier[40,51] name="constructor"
        value: FunctionExpression[51,70]
          params: Identifier[52,53] name="a"
          body: BlockStatement[55,70]
            body: ExpressionStatement[57,68]
              expression: AssignmentExpression[57,67] operator="="
                left: MemberExpression[57,63]
                  object: ThisExpression[57,61]
                  property: Identifier[62,63] name="a"
                right: Identifier[66,67] name="a"
  body[2]: ClassDeclaration[73,83]
    id: Identifier[79,80] name="B"
    body: ClassBody[81,83]
  body[3]: ExpressionStatement[84,112]
    expression: AssignmentExpression[84,111] operator="="
      left: MemberExpression[84,89]
        object: Identifier[84,87] name="out"
        property: Identifier[88,89] name="f"
      right: NewExpression[92,111]
        callee: Identifier[96,97] name="F"
        arguments[0]: Literal[98,99] value=1 raw="1"
        arguments[1]: Literal[101,102] value=2 raw="2"
        arguments[2]: CallExpression[104,107]
          callee: Identifier[104,105] name="g"
        arguments[3]: Literal[109,110] value=3 raw="3"
  body[4]: ExpressionStatement[113,163]
    expression: AssignmentExpression[113,162] operator="="
      left: MemberExpression[113,118]
        object: Identifier[113,116] name="out"
        property: Identifier[117,118] name="c"
      right: NewExpression[121,162]
        callee: Identifier[125,126] name="C"
        arguments[0]: Literal[127,128] value=1 raw="1"
        arguments[1]: Literal[130,131] value=2 raw="2"
        arguments[2]: ArrayExpression[133,138]
          elements: CallExpression[134,137]
            callee: Identifier[134,135] name="h"
        arguments[3]: ObjectExpression[140,151]
          properties: Property[142,149] kind="init"
            key: Identifier[142,143] name="k"
            value: UnaryExpression[145,149] prefix operator="!"
              argument: CallExpression[146,149]
                callee: Identifier[146,147] name="k"
        arguments[4]: UnaryExpression[153,161] prefix operator="void"
          argument: CallExpression[158,161]
            callee: Identifier[158,159] name="m"
  body[5]: ExpressionStatement[164,184]
    expression: AssignmentExpression[164,183] operator="="
      left: MemberExpression[164,169]
        object: Identifier[164,167] name="out"
        property: Identifier[168,169] name="b"
      right: NewExpression[172,183]
        callee: Identifier[176,177] name="B"
        arguments[0]: Literal[178,179] value=1 raw="1"
        arguments[1]: Literal[181,182] value=2 raw="2"
  body[6]: ExpressionStatement[185,233]
    expression: AssignmentExpression[185,232] operator="="
      left: MemberExpression[185,190]
        object: Identifier[185,188] name="out"
        property: Identifier[189,190] name="e"
      right: NewExpression[193,232]
        callee: FunctionExpression[198,225]
          body: BlockStatement[210,225]
            body: ExpressionStatement[212,223]
              expression: AssignmentExpression[212,222] operator="="
                left: MemberExpression[212,218]
                  object: ThisExpression[212,216]
                  property: Identifier[217,218] name="e"
                right: Literal[221,222] value=1 raw="1"
        arguments[0]: Literal[227,228] value=1 raw="1"
        arguments[1]: Literal[230,231] value=2 raw="2"
  body[7]: ExpressionStatement[234,294]
    expression: AssignmentExpression[234,293] operator="="
      left: MemberExpression[234,239]
        object: Identifier[234,237] name="out"
        property: Identifier[238,239] name="x"
      right: NewExpression[242,293]
        callee: ClassExpression[247,286]
          body: ClassBody[253,286]
            body: MethodDefinition[255,284] kind="constructor"
              key: Identifier[255,266] name="constructor"
              value: FunctionExpression[266,284]
                body: BlockStatement[269,284]
                  body: ExpressionStatement[271,282]
                    expression: AssignmentExpression[271,281] operator="="
                      left: MemberExpression[271,277]
                        object: ThisExpression[271,275]
                        property: Identifier[276,277] name="x"
                      right: Literal[280,281] value=1 raw="1"
        arguments[0]: Literal[288,289] value=1 raw="1"
        arguments[1]: Literal[291,292] value=2 raw="2"
  body[8]: ExpressionStatement[295,374]
    expression: AssignmentExpression[295,373] operator="="
      left: MemberExpression[295,300]
        object: Identifier[295,298] name="out"
        property: Identifier[299,300] name="d"
      right: NewExpression[303,373]
        callee: FunctionExpression[308,352]
          params: ObjectPattern[318,327]
            properties: Property[320,325] shorthand kind="init"
              key: Identifier[320,325] name="value"
              value: Identifier[320,325] name="value"
          body: BlockStatement[329,352]
            body: ExpressionStatement[331,350]
              expression: AssignmentExpression[331,349] operator="="
                left: MemberExpression[331,341]
                  object: ThisExpression[331,335]
                  property: Identifier[336,341] name="value"
                right: Identifier[344,349] name="value"
        arguments[0]: ObjectExpression[354,366]
          properties: Property[356,364] kind="init"
            key: Identifier[356,361] name="value"
            value: Literal[363,364] value=1 raw="1"
        arguments[1]: Literal[368,369] value=2 raw="2"
        arguments[2]: Literal[371,372] value=3 raw="3"
  body[9]: ExpressionStatement[375,385]
    expression: AssignmentExpression[375,384] operator="="
      left: MemberExpression[375,380]
        object: Identifier[375,378] name="out"
        property: Identifier[379,380] name="F"
      right: Identifier[383,384] name="F"
  body[10]: ExpressionStatement[386,396]
    expression: AssignmentExpression[386,395] operator="="
      left: MemberExpression[386,391]
        object: Identifier[386,389] name="out"
        property: Identifier[390,391] name="C"
      right: Identifier[394,395] name="C"
```

## prints {"mode":"beautify"}: code

```
function F(a) {
  this.a = a;
}
class C {
  constructor(a) {
    this.a = a;
  }
}
class B {}
out.f = new F(1, 2, g(), 3);
out.c = new C(1, 2, [h()], { k: !k() }, void m());
out.b = new B(1, 2);
out.e =
  new function () {
    this.e = 1;
  }(1, 2);
out.x =
  new class {
    constructor() {
      this.x = 1;
    }
  }(1, 2);
out.d =
  new function ({ value }) {
    this.value = value;
  }({ value: 1 }, 2, 3);
out.F = F;
out.C = C;
```

## prints {"mode":"minify"}: code

```
function F(a){this.a=a}class C{constructor(a){this.a=a}}class B{}out.f=new F(1,2,g(),3);out.c=new C(1,2,[h()],{k:!k()},void m());out.b=new B(1,2);out.e=new function(){this.e=1}(1,2);out.x=new class{constructor(){this.x=1}}(1,2);out.d=new function({value}){this.value=value}({value:1},2,3);out.F=F;out.C=C;
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
function F(a){this.a=a}class C{constructor(a){this.a=a}}class B{}out.f=new F(1,g()),out.c=new C(1,h(),k(),m()),out.b=new B,out.e=new function(){this.e=1},out.x=new class{constructor(){this.x=1}},out.d=new function({value}){this.value=value}({value:1}),out.F=F,out.C=C;
```

## prints {"mode":"copy"}: code

```
function F(a) { this.a = a; }
class C { constructor(a) { this.a = a; } }
class B {}
out.f = new F(1, 2, g(), 3);
out.c = new C(1, 2, [h()], { k: !k() }, void m());
out.b = new B(1, 2);
out.e = new (function () { this.e = 1; })(1, 2);
out.x = new (class { constructor() { this.x = 1; } })(1, 2);
out.d = new (function ({ value }) { this.value = value; })({ value: 1 }, 2, 3);
out.F = F;
out.C = C;

```
