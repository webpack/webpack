## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] ?[4,5] num[5,6] :[6,7] num[7,8] )[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] while[13,18] ([18,19] name[19,20] ?[20,21] name[21,22] :[22,23] name[23,24] )[24,25] ;[25,26] do[26,28] ;[28,29] while[29,34] ([34,35] name[35,36] ?[36,37] name[37,38] :[38,39] name[39,40] )[40,41] ;[41,42] switch[42,48] ([48,49] name[49,50] ?[50,51] name[51,52] :[52,53] name[53,54] )[54,55] {[55,56] case[56,60] num[61,62] :[62,63] name[63,64] ([64,65] )[65,66] ;[66,67] break[67,72] ;[72,73] case[73,77] num[78,79] :[79,80] name[80,81] ([81,82] )[82,83] }[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: IfStatement[0,13]
    test: ConditionalExpression[3,8]
      test: Identifier[3,4] name="n"
      consequent: Literal[5,6] value=1 raw="1"
      alternate: Literal[7,8] value=1 raw="1"
    consequent: ExpressionStatement[9,13]
      expression: CallExpression[9,12]
        callee: Identifier[9,10] name="f"
  body[1]: WhileStatement[13,26]
    test: ConditionalExpression[19,24]
      test: Identifier[19,20] name="n"
      consequent: Identifier[21,22] name="x"
      alternate: Identifier[23,24] name="x"
    body: EmptyStatement[25,26]
  body[2]: DoWhileStatement[26,42]
    body: EmptyStatement[28,29]
    test: ConditionalExpression[35,40]
      test: Identifier[35,36] name="n"
      consequent: Identifier[37,38] name="x"
      alternate: Identifier[39,40] name="x"
  body[3]: SwitchStatement[42,84]
    discriminant: ConditionalExpression[49,54]
      test: Identifier[49,50] name="n"
      consequent: Identifier[51,52] name="x"
      alternate: Identifier[53,54] name="x"
    cases[0]: SwitchCase[56,73]
      test: Literal[61,62] value=1 raw="1"
      consequent[0]: ExpressionStatement[63,67]
        expression: CallExpression[63,66]
          callee: Identifier[63,64] name="f"
      consequent[1]: BreakStatement[67,73]
    cases[1]: SwitchCase[73,83]
      test: Literal[78,79] value=2 raw="2"
      consequent: ExpressionStatement[80,83]
        expression: CallExpression[80,83]
          callee: Identifier[80,81] name="g"
```

## prints {"mode":"beautify"}: code

```
if (n ? 1 : 1) f();
while (n ? x : x) ;
do {} while (n ? x : x);
switch (n ? x : x) {
  case 1:
    f();
    break;
  case 2:
    g();
}
```

## prints {"mode":"minify"}: code

```
if(n?1:1)f();while(n?x:x);do{}while(n?x:x);switch(n?x:x){case 1:f();break;case 2:g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(n,f();n,x;);do{}while(n,x);switch(n,x){case 1:f();break;case 2:g()}
```

## prints {"mode":"copy"}: code

```
if(n?1:1)f();while(n?x:x);do;while(n?x:x);switch(n?x:x){case 1:f();break;case 2:g()}
```
