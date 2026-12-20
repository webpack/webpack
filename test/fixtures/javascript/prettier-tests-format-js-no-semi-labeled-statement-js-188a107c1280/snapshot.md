## tokenizes: tokens

```
name[0,5] :[5,6] while[7,12] ([12,13] num[13,14] )[14,15] name[16,19] comment[21,26|23,26|21,23]// ;[27,28] [[28,29] ][29,30] name[32,37] :[37,38] while[39,44] ([44,45] num[45,46] )[46,47] name[48,51] comment[53,58|55,58|53,55]// ;[59,60] name[60,63] comment[65,83|67,83|65,67]// name[84,89] :[89,90] while[91,96] ([99,100] num[103,104] )[104,105] name[108,111] ([112,113] )[116,117] ;[119,120] [[120,121] ][121,122] name[124,129] :[129,130] while[131,136] ([136,137] num[137,138] )[138,139] name[140,143] comment[144,157|146,155|144,146]/* ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: LabeledStatement[0,28]
    label: Identifier[0,5] name="label"
    body: WhileStatement[7,28]
      test: Literal[13,14] value=1 raw="1"
      body: ExpressionStatement[16,28]
        expression: Identifier[16,19] name="foo"
  body[1]: ExpressionStatement[28,30]
    expression: ArrayExpression[28,30]
  body[2]: LabeledStatement[32,60]
    label: Identifier[32,37] name="label"
    body: WhileStatement[39,60]
      test: Literal[45,46] value=1 raw="1"
      body: ExpressionStatement[48,60]
        expression: Identifier[48,51] name="foo"
  body[3]: ExpressionStatement[60,63]
    expression: Identifier[60,63] name="foo"
  body[4]: LabeledStatement[84,120]
    label: Identifier[84,89] name="label"
    body: WhileStatement[91,120]
      test: Literal[103,104] value=1 raw="1"
      body: ExpressionStatement[108,120]
        expression: CallExpression[108,117]
          callee: Identifier[108,111] name="foo"
  body[5]: ExpressionStatement[120,122]
    expression: ArrayExpression[120,122]
  body[6]: LabeledStatement[124,159]
    label: Identifier[124,129] name="label"
    body: WhileStatement[131,159]
      test: Literal[137,138] value=1 raw="1"
      body: ExpressionStatement[140,159]
        expression: Identifier[140,143] name="foo"
```

## prints {"mode":"beautify"}: code

```
label: while (1) foo;
[];

label: while (1) foo;
foo;
label: while (1) foo();
[];

label: while (1) foo;
```

## prints {"mode":"minify"}: code

```
label:while(1)foo;[];label:while(1)foo;foo;label:while(1)foo();[];label:while(1)foo;
```

## prints {"mode":"copy"}: code

```
label: while(1) foo

// 11
;[]

label: while(1) foo

// 21
;foo

// prettier-ignore
label: while   (   1)   foo (   )

;[]

label: while(1) foo /* comment */ ;

```
