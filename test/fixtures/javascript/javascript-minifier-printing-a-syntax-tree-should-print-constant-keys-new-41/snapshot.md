## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] {[13,14] {[14,15] name[15,16] ([16,17] )[17,18] }[18,19] }[19,20] }[20,21] if[21,23] ([23,24] name[24,25] )[25,26] {[26,27] {[27,28] name[28,29] ([29,30] )[30,31] }[31,32] }[32,33] else[33,37] name[38,39] ([39,40] )[40,41] ;[41,42] if[42,44] ([44,45] name[45,46] )[46,47] {[47,48] {[48,49] if[49,51] ([51,52] name[52,53] )[53,54] name[54,55] ([55,56] )[56,57] }[57,58] }[58,59] else[59,63] name[64,65] ([65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: ForStatement[0,21]
    body: BlockStatement[7,21]
      body: IfStatement[8,20]
        test: Identifier[11,12] name="a"
        consequent: BlockStatement[13,20]
          body: BlockStatement[14,19]
            body: ExpressionStatement[15,18]
              expression: CallExpression[15,18]
                callee: Identifier[15,16] name="f"
  body[1]: IfStatement[21,42]
    test: Identifier[24,25] name="a"
    consequent: BlockStatement[26,33]
      body: BlockStatement[27,32]
        body: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="b"
    alternate: ExpressionStatement[38,42]
      expression: CallExpression[38,41]
        callee: Identifier[38,39] name="d"
  body[2]: IfStatement[42,67]
    test: Identifier[45,46] name="a"
    consequent: BlockStatement[47,59]
      body: BlockStatement[48,58]
        body: IfStatement[49,57]
          test: Identifier[52,53] name="b"
          consequent: ExpressionStatement[54,57]
            expression: CallExpression[54,57]
              callee: Identifier[54,55] name="c"
    alternate: ExpressionStatement[64,67]
      expression: CallExpression[64,67]
        callee: Identifier[64,65] name="d"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (a) {
    {
      f();
    }
  }
}
if (a) {
  {
    b();
  }
} else d();
if (a) {
  {
    if (b) c();
  }
} else d();
```

## prints {"mode":"minify"}: code

```
for(;;){if(a){{f()}}}if(a){{b()}}else d();if(a){{if(b)c()}}else d();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
for(;;)if(a)f();a?b():d();if(a){if(b)c()}else d();
```

## prints {"mode":"copy"}: code

```
for(;;){if(a){{f()}}}if(a){{b()}}else d();if(a){{if(b)c()}}else d()
```
