## tokenizes: tokens

```
import[0,6] name[7,12] name[13,17] string[18,21|19,20]="x" ;[21,22] import[23,29] {[30,31] name[32,35] name[36,38] name[39,40] }[41,42] name[43,47] string[48,51|49,50]="y" ;[51,52] new[53,56] ([57,58] name[58,59] [[59,60] function[60,68] ([69,70] )[70,71] {[72,73] name[74,75] ([75,76] )[76,77] }[78,79] ][79,80] )[80,81] ;[81,82] new[83,86] ([87,88] name[88,89] [[89,90] ([90,91] )[91,92] =>[93,95] name[96,97] ([97,98] )[98,99] ][99,100] )[100,101] ;[101,102] new[103,106] ([107,108] name[108,109] [[109,110] name[110,111] ([111,112] )[112,113] ][113,114] )[114,115] ;[115,116] name[117,118] =[119,120] function[121,129] ([130,131] )[131,132] {[133,134] }[134,135] .[135,136] name[136,137] ;[137,138] do[139,141] ;[142,143] while[144,149] ([150,151] name[151,152] )[152,153] ;[153,154] {[155,156] ([157,158] string[158,161|159,160]="x" )[161,162] }[163,164] switch[165,171] ([172,173] name[173,174] )[174,175] {[176,177] case[178,182] num[183,184] :[184,185] ([186,187] string[187,190|188,189]="y" )[190,191] }[192,193] num[194,196]=1 in[197,199] name[200,201] ;[201,202] num[203,205]=0.5 in[206,208] name[209,210] ;[210,211] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: ImportDeclaration[0,22]
    specifiers: ImportDefaultSpecifier[7,12]
      local: Identifier[7,12] name="async"
    source: Literal[18,21] value="x" raw="'x'"
  body[1]: ImportDeclaration[23,52]
    specifiers: ImportSpecifier[32,40]
      imported: Identifier[32,35] name="let"
      local: Identifier[39,40] name="l"
    source: Literal[48,51] value="y" raw="'y'"
  body[2]: ExpressionStatement[53,82]
    expression: NewExpression[53,81]
      callee: MemberExpression[58,80] computed
        object: Identifier[58,59] name="a"
        property: FunctionExpression[60,79]
          body: BlockStatement[72,79]
            body: ExpressionStatement[74,77]
              expression: CallExpression[74,77]
                callee: Identifier[74,75] name="b"
  body[3]: ExpressionStatement[83,102]
    expression: NewExpression[83,101]
      callee: MemberExpression[88,100] computed
        object: Identifier[88,89] name="a"
        property: ArrowFunctionExpression[90,99] expression
          body: CallExpression[96,99]
            callee: Identifier[96,97] name="b"
  body[4]: ExpressionStatement[103,116]
    expression: NewExpression[103,115]
      callee: MemberExpression[108,114] computed
        object: Identifier[108,109] name="a"
        property: CallExpression[110,113]
          callee: Identifier[110,111] name="b"
  body[5]: ExpressionStatement[117,138]
    expression: AssignmentExpression[117,137] operator="="
      left: Identifier[117,118] name="x"
      right: MemberExpression[121,137]
        object: FunctionExpression[121,135]
          body: BlockStatement[133,135]
        property: Identifier[136,137] name="y"
  body[6]: DoWhileStatement[139,154]
    body: EmptyStatement[142,143]
    test: Identifier[151,152] name="a"
  body[7]: BlockStatement[155,164]
    body: ExpressionStatement[157,162]
      expression: Literal[158,161] value="x" raw="'x'"
  body[8]: SwitchStatement[165,193]
    discriminant: Identifier[173,174] name="a"
    cases: SwitchCase[178,191]
      test: Literal[183,184] value=1 raw="1"
      consequent: ExpressionStatement[186,191]
        expression: Literal[187,190] value="y" raw="'y'"
  body[9]: ExpressionStatement[194,202]
    expression: BinaryExpression[194,201] operator="in"
      left: Literal[194,196] value=1 raw="1."
      right: Identifier[200,201] name="a"
  body[10]: ExpressionStatement[203,211]
    expression: BinaryExpression[203,210] operator="in"
      left: Literal[203,205] value=0.5 raw=".5"
      right: Identifier[209,210] name="a"
```

## prints {"mode":"beautify"}: code

```
import async from "x";
import { let as l } from "y";
new a[
  function () {
    b();
  }
]();
new a[() => b()]();
new (a[b()])();
x = function () {}.y;
do {} while (a);
{
  "x";
}
switch (a) {
  case 1:
    "y";
}
1 in a;
.5 in a;
```

## prints {"mode":"minify"}: code

```
import async from"x";import{let as l}from"y";new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);{"x"}switch(a){case 1:"y"}1 in a;.5 in a;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
import"x";import"y";new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);a;1 in a;.5 in a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
import"x";import"y";new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);a;1 in a;.5 in a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
import'x';import'y';new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);a;1. in a;.5 in a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
import"x"
import"y"
new a[function(){b()}],new a[()=>b()],new(a[b()]),x=(function(){}).y
do{}while(a)
a,1 in a,.5 in a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
import"x";import"y";new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);a;1 in a;.5 in a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
import"x";import"y";new a[function(){b()}];new a[()=>b()];new(a[b()]);x=function(){}.y;do{}while(a);a;1 in a;.5 in a;
```

## prints {"mode":"copy"}: code

```
import async from 'x'; import { let as l } from 'y'; new (a[function () { b() }]); new (a[() => b()]); new (a[b()]); x = function () {}.y; do ; while (a); { ('x') } switch (a) { case 1: ('y') } 1. in a; .5 in a;
```
