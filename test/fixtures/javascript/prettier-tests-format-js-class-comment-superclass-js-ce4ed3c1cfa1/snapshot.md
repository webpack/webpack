## tokenizes: tokens

```
class[0,5] name[6,7] comment[8,20|10,20|8,10]// comment[23,35|25,35|23,25]// extends[38,45] name[46,47] {[48,49] }[49,50] class[52,57] name[58,60] extends[61,68] name[69,70] comment[71,82|73,82|71,73]// comment[83,94|85,94|83,85]// comment[95,106|97,106|95,97]// {[107,108] }[108,109] class[111,116] name[117,119] comment[120,127|122,125|120,122]/* extends[128,135] name[136,137] {[138,139] }[139,140] class[141,146] name[147,149] extends[150,157] name[158,159] comment[160,167|162,165|160,162]/* {[168,169] }[169,170] class[171,176] name[177,179] extends[180,187] comment[188,195|190,193|188,190]/* name[196,197] {[198,199] }[199,200] ([202,203] class[203,208] name[209,211] comment[212,224|214,224|212,214]// comment[227,239|229,239|227,229]// extends[242,249] name[250,251] {[252,253] }[253,254] )[254,255] ;[255,256] ([258,259] class[259,264] name[265,267] extends[268,275] name[276,277] comment[278,289|280,289|278,280]// comment[290,301|292,301|290,292]// comment[302,313|304,313|302,304]// {[314,315] }[315,316] )[316,317] ;[317,318] ([320,321] class[321,326] name[327,329] comment[330,337|332,335|330,332]/* extends[338,345] name[346,347] {[348,349] }[349,350] )[350,351] ;[351,352] ([353,354] class[354,359] name[360,362] extends[363,370] name[371,372] comment[373,380|375,378|373,375]/* {[381,382] }[382,383] )[383,384] ;[384,385] ([386,387] class[387,392] name[393,395] extends[396,403] comment[404,411|406,409|404,406]/* name[412,413] {[414,415] }[415,416] )[416,417] ;[417,418] class[420,425] name[426,427] extends[428,435] name[436,437] comment[438,448|440,448|438,440]// {[449,450] name[453,464] ([464,465] )[465,466] {[467,468] }[468,469] }[470,471] class[473,478] name[479,480] extends[481,488] name[489,490] comment[491,502|493,502|491,493]// {[503,504] name[507,518] ([518,519] )[519,520] {[521,522] }[522,523] }[524,525] class[527,532] name[533,535] comment[537,547|539,547|537,539]// extends[548,555] name[556,560] {[561,562] name[564,567] ([567,568] )[568,569] {[569,570] }[570,571] }[572,573] ([575,576] class[576,581] name[582,585] extends[586,593] comment[594,601|596,599|594,596]/* comment[602,623|604,621|602,604]/* name[623,624] {[625,626] }[626,627] )[627,628] ;[628,629] class[630,635] name[636,639] extends[640,647] comment[648,655|650,653|648,650]/* comment[656,677|658,675|656,658]/* name[677,678] {[679,680] }[680,681] end=682
```

## parses: tree

```
Program[0,682] sourceType="module"
  body[0]: ClassDeclaration[0,50]
    id: Identifier[6,7] name="A"
    superClass: Identifier[46,47] name="B"
    body: ClassBody[48,50]
  body[1]: ClassDeclaration[52,109]
    id: Identifier[58,60] name="A1"
    superClass: Identifier[69,70] name="B"
    body: ClassBody[107,109]
  body[2]: ClassDeclaration[111,140]
    id: Identifier[117,119] name="A2"
    superClass: Identifier[136,137] name="B"
    body: ClassBody[138,140]
  body[3]: ClassDeclaration[141,170]
    id: Identifier[147,149] name="A3"
    superClass: Identifier[158,159] name="B"
    body: ClassBody[168,170]
  body[4]: ClassDeclaration[171,200]
    id: Identifier[177,179] name="A4"
    superClass: Identifier[196,197] name="B"
    body: ClassBody[198,200]
  body[5]: ExpressionStatement[202,256]
    expression: ClassExpression[203,254]
      id: Identifier[209,211] name="A5"
      superClass: Identifier[250,251] name="B"
      body: ClassBody[252,254]
  body[6]: ExpressionStatement[258,318]
    expression: ClassExpression[259,316]
      id: Identifier[265,267] name="A6"
      superClass: Identifier[276,277] name="B"
      body: ClassBody[314,316]
  body[7]: ExpressionStatement[320,352]
    expression: ClassExpression[321,350]
      id: Identifier[327,329] name="A7"
      superClass: Identifier[346,347] name="B"
      body: ClassBody[348,350]
  body[8]: ExpressionStatement[353,385]
    expression: ClassExpression[354,383]
      id: Identifier[360,362] name="A8"
      superClass: Identifier[371,372] name="B"
      body: ClassBody[381,383]
  body[9]: ExpressionStatement[386,418]
    expression: ClassExpression[387,416]
      id: Identifier[393,395] name="A9"
      superClass: Identifier[412,413] name="B"
      body: ClassBody[414,416]
  body[10]: ClassDeclaration[420,471]
    id: Identifier[426,427] name="a"
    superClass: Identifier[436,437] name="b"
    body: ClassBody[449,471]
      body: MethodDefinition[453,469] kind="constructor"
        key: Identifier[453,464] name="constructor"
        value: FunctionExpression[464,469]
          body: BlockStatement[467,469]
  body[11]: ClassDeclaration[473,525]
    id: Identifier[479,480] name="c"
    superClass: Identifier[489,490] name="d"
    body: ClassBody[503,525]
      body: MethodDefinition[507,523] kind="constructor"
        key: Identifier[507,518] name="constructor"
        value: FunctionExpression[518,523]
          body: BlockStatement[521,523]
  body[12]: ClassDeclaration[527,573]
    id: Identifier[533,535] name="C2"
    superClass: Identifier[556,560] name="Base"
    body: ClassBody[561,573]
      body: MethodDefinition[564,571] kind="method"
        key: Identifier[564,567] name="foo"
        value: FunctionExpression[567,571]
          body: BlockStatement[569,571]
  body[13]: ExpressionStatement[575,629]
    expression: ClassExpression[576,627]
      id: Identifier[582,585] name="A10"
      superClass: Identifier[623,624] name="B"
      body: ClassBody[625,627]
  body[14]: ClassDeclaration[630,681]
    id: Identifier[636,639] name="A10"
    superClass: Identifier[677,678] name="B"
    body: ClassBody[679,681]
```

## prints {"mode":"beautify"}: code

```
class A extends B {}

class A1 extends B {}

class A2 extends B {}
class A3 extends B {}
class A4 extends B {}

(class A5 extends B {});

(class A6 extends B {});

(class A7 extends B {});
(class A8 extends B {});
(class A9 extends B {});

class a extends b {
  constructor() {}
}

class c extends d {
  constructor() {}
}

class C2 extends Base {
  foo() {}
}

(class A10 extends B {});
class A10 extends B {}
```

## prints {"mode":"minify"}: code

```
class A extends B{}class A1 extends B{}class A2 extends B{}class A3 extends B{}class A4 extends B{}(class A5 extends B{});(class A6 extends B{});(class A7 extends B{});(class A8 extends B{});(class A9 extends B{});class a extends b{constructor(){}}class c extends d{constructor(){}}class C2 extends Base{foo(){}}(class A10 extends B{});class A10 extends B{}
```

## prints {"mode":"copy"}: code

```
class A // comment 1
  // comment 2
  extends B {}

class A1 extends B // comment1
// comment2
// comment3
{}

class A2 /* a */ extends B {}
class A3 extends B /* a */ {}
class A4 extends /* a */ B {}

(class A5 // comment 1
  // comment 2
  extends B {});

(class A6 extends B // comment1
// comment2
// comment3
{});

(class A7 /* a */ extends B {});
(class A8 extends B /* a */ {});
(class A9 extends /* a */ B {});

class a extends b // comment
{
  constructor() {}
}

class c extends d
// comment2
{
  constructor() {}
}

class C2  // comment
extends Base
{  foo(){} }

(class A10 extends /* a */ /* prettier-ignore */B {});
class A10 extends /* a */ /* prettier-ignore */B {}

```
