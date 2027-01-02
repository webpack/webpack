## tokenizes: tokens

```
string[0,9|1,8]="use asm" ;[9,10] name[11,16] :[16,17] if[18,20] ([21,22] name[22,23] )[23,24] name[25,26] ([26,27] )[27,28] ;[28,29] else[30,34] name[35,36] ([36,37] )[37,38] ;[38,39] switch[40,46] ([47,48] name[48,49] )[49,50] {[51,52] case[53,57] num[58,59] :[59,60] var[61,64] name[65,66] =[67,68] num[69,70] ;[70,71] }[72,73] try[74,77] {[78,79] name[80,81] ([81,82] )[82,83] ;[83,84] }[85,86] catch[87,92] ([93,94] {[94,95] name[96,103] }[104,105] )[105,106] {[107,108] name[109,110] ([110,111] )[111,112] ;[112,113] }[114,115] var[116,119] {[120,121] name[122,123] }[124,125] =[126,127] name[128,129] ;[129,130] name[131,134] name[135,136] ;[136,137] ([138,139] {[139,140] name[141,142] }[143,144] =[145,146] name[147,148] )[148,149] ;[149,150] name[151,152] +/-[153,154] name[155,156] ;[156,157] ([158,159] class[159,164] name[165,166] {[167,168] }[168,169] )[169,170] ;[170,171] name[172,173] ?.[173,175] name[175,176] ;[176,177] import[178,184] ([184,185] string[185,190|186,189]="./m" )[190,191] ;[191,192] name[193,194] ([194,195] )[195,196] .[196,197] name[197,198] ;[198,199] name[200,201] ([201,202] )[202,203] .[203,204] name[204,205] .[205,206] name[206,207] ;[207,208] function[209,217] name[218,220] ([220,221] )[221,222] {[223,224] }[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body[0]: ExpressionStatement[0,10] directive="use asm"
    expression: Literal[0,9] value="use asm" raw="\"use asm\""
  body[1]: LabeledStatement[11,39]
    label: Identifier[11,16] name="label"
    body: IfStatement[18,39]
      test: Identifier[22,23] name="a"
      consequent: ExpressionStatement[25,29]
        expression: CallExpression[25,28]
          callee: Identifier[25,26] name="b"
      alternate: ExpressionStatement[35,39]
        expression: CallExpression[35,38]
          callee: Identifier[35,36] name="c"
  body[2]: SwitchStatement[40,73]
    discriminant: Identifier[48,49] name="a"
    cases: SwitchCase[53,71]
      test: Literal[58,59] value=1 raw="1"
      consequent: VariableDeclaration[61,71] kind="var"
        declarations: VariableDeclarator[65,70]
          id: Identifier[65,66] name="s"
          init: Literal[69,70] value=1 raw="1"
  body[3]: TryStatement[74,115]
    block: BlockStatement[78,86]
      body: ExpressionStatement[80,84]
        expression: CallExpression[80,83]
          callee: Identifier[80,81] name="t"
    handler: CatchClause[87,115]
      param: ObjectPattern[94,105]
        properties: Property[96,103] shorthand kind="init"
          key: Identifier[96,103] name="message"
          value: Identifier[96,103] name="message"
      body: BlockStatement[107,115]
        body: ExpressionStatement[109,113]
          expression: CallExpression[109,112]
            callee: Identifier[109,110] name="m"
  body[4]: VariableDeclaration[116,130] kind="var"
    declarations: VariableDeclarator[120,129]
      id: ObjectPattern[120,125]
        properties: Property[122,123] shorthand kind="init"
          key: Identifier[122,123] name="x"
          value: Identifier[122,123] name="x"
      init: Identifier[128,129] name="y"
  body[5]: VariableDeclaration[131,137] kind="let"
    declarations: VariableDeclarator[135,136]
      id: Identifier[135,136] name="z"
  body[6]: ExpressionStatement[138,150]
    expression: AssignmentExpression[139,148] operator="="
      left: ObjectPattern[139,144]
        properties: Property[141,142] shorthand kind="init"
          key: Identifier[141,142] name="x"
          value: Identifier[141,142] name="x"
      right: Identifier[147,148] name="y"
  body[7]: ExpressionStatement[151,157]
    expression: BinaryExpression[151,156] operator="+"
      left: Identifier[151,152] name="a"
      right: Identifier[155,156] name="b"
  body[8]: ExpressionStatement[158,171]
    expression: ClassExpression[159,169]
      id: Identifier[165,166] name="C"
      body: ClassBody[167,169]
  body[9]: ExpressionStatement[172,177]
    expression: ChainExpression[172,176]
      expression: MemberExpression[172,176] optional
        object: Identifier[172,173] name="a"
        property: Identifier[175,176] name="b"
  body[10]: ExpressionStatement[178,192]
    expression: ImportExpression[178,191]
      source: Literal[185,190] value="./m" raw="\"./m\""
  body[11]: ExpressionStatement[193,199]
    expression: MemberExpression[193,198]
      object: CallExpression[193,196]
        callee: Identifier[193,194] name="f"
      property: Identifier[197,198] name="g"
  body[12]: ExpressionStatement[200,208]
    expression: MemberExpression[200,207]
      object: MemberExpression[200,205]
        object: CallExpression[200,203]
          callee: Identifier[200,201] name="f"
        property: Identifier[204,205] name="g"
      property: Identifier[206,207] name="h"
  body[13]: FunctionDeclaration[209,225]
    id: Identifier[218,220] name="fd"
    body: BlockStatement[223,225]
```

## prints {"mode":"beautify"}: code

```
"use asm";
label: if (a) b(); else c();
switch (a) {
  case 1:
    var s = 1;
}
try {
  t();
} catch ({ message }) {
  m();
}
var { x } = y;
let z;
({ x } = y);
a + b;
(class C {});
a?.b;
import("./m");
f().g;
f().g.h;
function fd() {}
```

## prints {"mode":"minify"}: code

```
"use asm";label:if(a)b();else c();switch(a){case 1:var s=1}try{t()}catch({message}){m()}var{x}=y;let z;({x}=y);a+b;(class C{});a?.b;import("./m");f().g;f().g.h;function fd(){}
```

## prints {"mode":"copy"}: code

```
"use asm";
label: if (a) b(); else c();
switch (a) { case 1: var s = 1; }
try { t(); } catch ({ message }) { m(); }
var { x } = y;
let z;
({ x } = y);
a + b;
(class C {});
a?.b;
import("./m");
f().g;
f().g.h;
function fd() {}

```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
"use asm";a?b():c(),a;try{t()}catch({message:a}){m()}var{x:s}=y;({x:s}=y),a+b,a?.b,import("./m"),f().g,f().g.h;
```
