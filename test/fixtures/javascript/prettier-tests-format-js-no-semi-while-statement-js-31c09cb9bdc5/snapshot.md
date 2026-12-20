## tokenizes: tokens

```
while[0,5] ([5,6] num[6,7] )[7,8] name[9,12] comment[14,19|16,19|14,16]// ;[20,21] [[21,22] ][22,23] while[25,30] ([30,31] num[31,32] )[32,33] name[34,37] comment[39,44|41,44|39,41]// ;[45,46] name[46,49] comment[51,69|53,69|51,53]// while[70,75] ([78,79] num[82,83] )[83,84] name[87,90] ([91,92] )[95,96] ;[98,99] [[99,100] ][100,101] while[103,108] ([108,109] num[109,110] )[110,111] name[112,115] comment[116,129|118,127|116,118]/* ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: WhileStatement[0,21]
    test: Literal[6,7] value=1 raw="1"
    body: ExpressionStatement[9,21]
      expression: Identifier[9,12] name="foo"
  body[1]: ExpressionStatement[21,23]
    expression: ArrayExpression[21,23]
  body[2]: WhileStatement[25,46]
    test: Literal[31,32] value=1 raw="1"
    body: ExpressionStatement[34,46]
      expression: Identifier[34,37] name="foo"
  body[3]: ExpressionStatement[46,49]
    expression: Identifier[46,49] name="foo"
  body[4]: WhileStatement[70,99]
    test: Literal[82,83] value=1 raw="1"
    body: ExpressionStatement[87,99]
      expression: CallExpression[87,96]
        callee: Identifier[87,90] name="foo"
  body[5]: ExpressionStatement[99,101]
    expression: ArrayExpression[99,101]
  body[6]: WhileStatement[103,131]
    test: Literal[109,110] value=1 raw="1"
    body: ExpressionStatement[112,131]
      expression: Identifier[112,115] name="foo"
```

## prints {"mode":"beautify"}: code

```
while (1) foo;
[];

while (1) foo;
foo;
while (1) foo();
[];

while (1) foo;
```

## prints {"mode":"minify"}: code

```
while(1)foo;[];while(1)foo;foo;while(1)foo();[];while(1)foo;
```

## prints {"mode":"copy"}: code

```
while(1) foo

// 11
;[]

while(1) foo

// 21
;foo

// prettier-ignore
while   (   1)   foo (   )

;[]

while(1) foo /* comment */ ;

```
