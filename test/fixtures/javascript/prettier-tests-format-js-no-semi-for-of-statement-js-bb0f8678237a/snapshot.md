## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] name[10,11] )[11,12] name[13,16] comment[18,23|20,23|18,20]// ;[24,25] [[25,26] ][26,27] for[29,32] ([33,34] name[34,35] name[36,38] name[39,40] )[40,41] name[42,45] comment[47,52|49,52|47,49]// ;[53,54] name[54,57] comment[59,77|61,77|59,61]// for[78,81] ([82,83] name[86,87] name[88,90] name[93,94] )[94,95] name[98,101] ([102,103] )[106,107] ;[109,110] [[110,111] ][111,112] for[114,117] ([118,119] name[119,120] name[121,123] name[124,125] )[125,126] name[127,130] comment[131,144|133,142|131,133]/* ;[145,146] comment[148,166|150,166|148,150]// for[167,170] ([171,172] name[175,176] name[177,179] name[182,183] )[183,184] while[185,190] ([193,194] num[197,198] )[198,199] name[202,205] ([206,207] )[210,211] ;[213,214] [[214,215] ][215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ForOfStatement[0,25]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: ExpressionStatement[13,25]
      expression: Identifier[13,16] name="foo"
  body[1]: ExpressionStatement[25,27]
    expression: ArrayExpression[25,27]
  body[2]: ForOfStatement[29,54]
    left: Identifier[34,35] name="a"
    right: Identifier[39,40] name="b"
    body: ExpressionStatement[42,54]
      expression: Identifier[42,45] name="foo"
  body[3]: ExpressionStatement[54,57]
    expression: Identifier[54,57] name="foo"
  body[4]: ForOfStatement[78,110]
    left: Identifier[86,87] name="a"
    right: Identifier[93,94] name="b"
    body: ExpressionStatement[98,110]
      expression: CallExpression[98,107]
        callee: Identifier[98,101] name="foo"
  body[5]: ExpressionStatement[110,112]
    expression: ArrayExpression[110,112]
  body[6]: ForOfStatement[114,146]
    left: Identifier[119,120] name="a"
    right: Identifier[124,125] name="b"
    body: ExpressionStatement[127,146]
      expression: Identifier[127,130] name="foo"
  body[7]: ForOfStatement[167,214]
    left: Identifier[175,176] name="a"
    right: Identifier[182,183] name="b"
    body: WhileStatement[185,214]
      test: Literal[197,198] value=1 raw="1"
      body: ExpressionStatement[202,214]
        expression: CallExpression[202,211]
          callee: Identifier[202,205] name="foo"
  body[8]: ExpressionStatement[214,216]
    expression: ArrayExpression[214,216]
```

## prints {"mode":"beautify"}: code

```
for (a of b) foo;
[];

for (a of b) foo;
foo;
for (a of b) foo();
[];

for (a of b) foo;
for (a of b) while (1) foo();
[];
```

## prints {"mode":"minify"}: code

```
for(a of b)foo;[];for(a of b)foo;foo;for(a of b)foo();[];for(a of b)foo;for(a of b)while(1)foo();[];
```

## prints {"mode":"copy"}: code

```
for (a of b) foo

// 11
;[]

for (a of b) foo

// 21
;foo

// prettier-ignore
for (   a of   b)   foo (   )

;[]

for (a of b) foo /* comment */ ;

// prettier-ignore
for (   a of   b) while   (   1)   foo (   )

;[]

```
