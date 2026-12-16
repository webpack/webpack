## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] in[7,9] name[10,11] )[11,12] name[13,16] comment[18,23|20,23|18,20]// ;[24,25] [[25,26] ][26,27] for[29,32] ([33,34] name[34,35] in[36,38] name[39,40] )[40,41] name[42,45] comment[47,52|49,52|47,49]// ;[53,54] name[54,57] comment[59,77|61,77|59,61]// for[78,81] ([82,83] name[86,87] in[88,90] name[93,94] )[94,95] name[98,101] ([102,103] )[106,107] ;[109,110] [[110,111] ][111,112] for[114,117] ([118,119] name[119,120] in[121,123] name[124,125] )[125,126] name[127,130] comment[131,144|133,142|131,133]/* ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ForInStatement[0,25]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: ExpressionStatement[13,25]
      expression: Identifier[13,16] name="foo"
  body[1]: ExpressionStatement[25,27]
    expression: ArrayExpression[25,27]
  body[2]: ForInStatement[29,54]
    left: Identifier[34,35] name="a"
    right: Identifier[39,40] name="b"
    body: ExpressionStatement[42,54]
      expression: Identifier[42,45] name="foo"
  body[3]: ExpressionStatement[54,57]
    expression: Identifier[54,57] name="foo"
  body[4]: ForInStatement[78,110]
    left: Identifier[86,87] name="a"
    right: Identifier[93,94] name="b"
    body: ExpressionStatement[98,110]
      expression: CallExpression[98,107]
        callee: Identifier[98,101] name="foo"
  body[5]: ExpressionStatement[110,112]
    expression: ArrayExpression[110,112]
  body[6]: ForInStatement[114,146]
    left: Identifier[119,120] name="a"
    right: Identifier[124,125] name="b"
    body: ExpressionStatement[127,146]
      expression: Identifier[127,130] name="foo"
```

## prints {"mode":"beautify"}: code

```
for (a in b) foo;
[];

for (a in b) foo;
foo;
for (a in b) foo();
[];

for (a in b) foo;
```

## prints {"mode":"minify"}: code

```
for(a in b)foo;[];for(a in b)foo;foo;for(a in b)foo();[];for(a in b)foo;
```

## prints {"mode":"copy"}: code

```
for (a in b) foo

// 11
;[]

for (a in b) foo

// 21
;foo

// prettier-ignore
for (   a in   b)   foo (   )

;[]

for (a in b) foo /* comment */ ;

```
