## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] name[5,6] ;[6,7] )[7,8] {[8,9] if[9,11] ([11,12] name[12,13] )[13,14] break[14,19] ;[19,20] else[20,24] function[25,33] name[34,35] ([35,36] )[36,37] {[37,38] }[38,39] }[39,40] for[40,43] ([43,44] ;[44,45] name[45,46] ;[46,47] )[47,48] {[48,49] if[49,51] ([51,52] name[52,53] )[53,54] break[54,59] ;[59,60] else[60,64] {[64,65] name[65,66] ([66,67] )[67,68] ;[68,69] name[69,70] ([70,71] )[71,72] }[72,73] }[73,74] comment[74,82|76,80|74,76]/* name[82,83] :[83,84] while[84,89] ([89,90] num[90,91] )[91,92] name[92,93] ([93,94] )[94,95] ;[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="script"
  body[0]: ForStatement[0,40]
    test: Identifier[5,6] name="a"
    body: BlockStatement[8,40]
      body: IfStatement[9,39]
        test: Identifier[12,13] name="x"
        consequent: BreakStatement[14,20]
        alternate: FunctionDeclaration[25,39]
          id: Identifier[34,35] name="f"
          body: BlockStatement[37,39]
  body[1]: ForStatement[40,74]
    test: Identifier[45,46] name="a"
    body: BlockStatement[48,74]
      body: IfStatement[49,73]
        test: Identifier[52,53] name="x"
        consequent: BreakStatement[54,60]
        alternate: BlockStatement[64,73]
          body[0]: ExpressionStatement[65,69]
            expression: CallExpression[65,68]
              callee: Identifier[65,66] name="y"
          body[1]: ExpressionStatement[69,72]
            expression: CallExpression[69,72]
              callee: Identifier[69,70] name="z"
  body[2]: LabeledStatement[82,96]
    label: Identifier[82,83] name="l"
    body: WhileStatement[84,96]
      test: Literal[90,91] value=0 raw="0"
      body: ExpressionStatement[92,96]
        expression: CallExpression[92,95]
          callee: Identifier[92,93] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:25)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
for(;a&&!x;){function f(){}}for(;a&&!x;){y(),z()}/*! c */l:for(;0;)f();
```
