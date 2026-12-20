## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] name[7,10] comment[12,17|14,17|12,14]// ;[18,19] [[19,20] ][20,21] if[23,25] ([26,27] num[27,28] )[28,29] name[30,33] comment[35,40|37,40|35,37]// ;[41,42] name[42,45] comment[47,65|49,65|47,49]// if[66,68] ([69,70] num[73,74] )[74,75] name[79,82] ;[84,85] [[85,86] ][86,87] if[89,91] ([92,93] num[93,94] )[94,95] name[96,99] comment[100,113|102,111|100,102]/* ;[114,115] if[117,119] ([120,121] num[121,122] )[122,123] ;[124,125] else[126,130] name[131,134] comment[136,141|138,141|136,138]// ;[142,143] [[143,144] ][144,145] if[147,149] ([150,151] num[151,152] )[152,153] ;[154,155] else[156,160] name[161,164] comment[166,171|168,171|166,168]// ;[172,173] name[173,176] comment[178,196|180,196|178,180]// if[197,199] ([200,201] num[204,205] )[205,206] ;[207,208] else[209,213] name[217,220] ;[222,223] [[223,224] ][224,225] if[227,229] ([230,231] num[231,232] )[232,233] ;[234,235] else[236,240] name[241,244] comment[245,258|247,256|245,247]/* ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: IfStatement[0,19]
    test: Literal[4,5] value=1 raw="1"
    consequent: ExpressionStatement[7,19]
      expression: Identifier[7,10] name="foo"
  body[1]: ExpressionStatement[19,21]
    expression: ArrayExpression[19,21]
  body[2]: IfStatement[23,42]
    test: Literal[27,28] value=1 raw="1"
    consequent: ExpressionStatement[30,42]
      expression: Identifier[30,33] name="foo"
  body[3]: ExpressionStatement[42,45]
    expression: Identifier[42,45] name="foo"
  body[4]: IfStatement[66,85]
    test: Literal[73,74] value=1 raw="1"
    consequent: ExpressionStatement[79,85]
      expression: Identifier[79,82] name="foo"
  body[5]: ExpressionStatement[85,87]
    expression: ArrayExpression[85,87]
  body[6]: IfStatement[89,115]
    test: Literal[93,94] value=1 raw="1"
    consequent: ExpressionStatement[96,115]
      expression: Identifier[96,99] name="foo"
  body[7]: IfStatement[117,143]
    test: Literal[121,122] value=1 raw="1"
    consequent: EmptyStatement[124,125]
    alternate: ExpressionStatement[131,143]
      expression: Identifier[131,134] name="foo"
  body[8]: ExpressionStatement[143,145]
    expression: ArrayExpression[143,145]
  body[9]: IfStatement[147,173]
    test: Literal[151,152] value=1 raw="1"
    consequent: EmptyStatement[154,155]
    alternate: ExpressionStatement[161,173]
      expression: Identifier[161,164] name="foo"
  body[10]: ExpressionStatement[173,176]
    expression: Identifier[173,176] name="foo"
  body[11]: IfStatement[197,223]
    test: Literal[204,205] value=1 raw="1"
    consequent: EmptyStatement[207,208]
    alternate: ExpressionStatement[217,223]
      expression: Identifier[217,220] name="foo"
  body[12]: ExpressionStatement[223,225]
    expression: ArrayExpression[223,225]
  body[13]: IfStatement[227,260]
    test: Literal[231,232] value=1 raw="1"
    consequent: EmptyStatement[234,235]
    alternate: ExpressionStatement[241,260]
      expression: Identifier[241,244] name="foo"
```

## prints {"mode":"beautify"}: code

```
if (1) foo;
[];

if (1) foo;
foo;
if (1) foo;
[];

if (1) foo;

if (1) ; else foo;
[];

if (1) ; else foo;
foo;
if (1) ; else foo;
[];

if (1) ; else foo;
```

## prints {"mode":"minify"}: code

```
if(1)foo;[];if(1)foo;foo;if(1)foo;[];if(1)foo;if(1);else foo;[];if(1);else foo;foo;if(1);else foo;[];if(1);else foo;
```

## prints {"mode":"copy"}: code

```
if (1) foo

// 11
;[]

if (1) foo

// 21
;foo

// prettier-ignore
if (   1)    foo

;[]

if (1) foo /* comment */ ;

if (1) ; else foo

// 11
;[]

if (1) ; else foo

// 21
;foo

// prettier-ignore
if (   1) ; else    foo

;[]

if (1) ; else foo /* comment */ ;

```
