## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,12] .[15,16] name[16,19] ([19,20] )[20,21] ;[24,25] name[27,30] ([30,31] )[31,32] ;[32,33] const[35,40] name[41,43] =[43,44] name[44,47] .[50,51] name[51,54] ([54,55] )[55,56] ;[59,60] +/-[62,63] name[63,66] ([66,67] )[67,68] ;[68,69] name[71,72] =[72,73] name[73,76] .[79,80] name[80,83] ([83,84] )[84,85] ;[88,89] name[91,94] ([94,95] )[95,96] ;[96,97] name[99,100] =[100,101] name[101,104] .[107,108] name[108,111] ([111,112] )[112,113] ;[116,117] +/-[119,120] name[120,123] ([123,124] )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,8] name="a1"
      init: CallExpression[9,21]
        callee: MemberExpression[9,19]
          object: Identifier[9,12] name="foo"
          property: Identifier[16,19] name="bar"
  body[1]: ExpressionStatement[27,33]
    expression: CallExpression[27,32]
      callee: Identifier[27,30] name="bar"
  body[2]: VariableDeclaration[35,60] kind="const"
    declarations: VariableDeclarator[41,56]
      id: Identifier[41,43] name="a2"
      init: CallExpression[44,56]
        callee: MemberExpression[44,54]
          object: Identifier[44,47] name="foo"
          property: Identifier[51,54] name="bar"
  body[3]: ExpressionStatement[62,69]
    expression: UnaryExpression[62,68] prefix operator="+"
      argument: CallExpression[63,68]
        callee: Identifier[63,66] name="bar"
  body[4]: ExpressionStatement[71,89]
    expression: AssignmentExpression[71,85] operator="="
      left: Identifier[71,72] name="a"
      right: CallExpression[73,85]
        callee: MemberExpression[73,83]
          object: Identifier[73,76] name="foo"
          property: Identifier[80,83] name="bar"
  body[5]: ExpressionStatement[91,97]
    expression: CallExpression[91,96]
      callee: Identifier[91,94] name="bar"
  body[6]: ExpressionStatement[99,117]
    expression: AssignmentExpression[99,113] operator="="
      left: Identifier[99,100] name="a"
      right: CallExpression[101,113]
        callee: MemberExpression[101,111]
          object: Identifier[101,104] name="foo"
          property: Identifier[108,111] name="bar"
  body[7]: ExpressionStatement[119,126]
    expression: UnaryExpression[119,125] prefix operator="+"
      argument: CallExpression[120,125]
        callee: Identifier[120,123] name="bar"
```

## prints {"mode":"beautify"}: code

```
const a1 = foo.bar();

bar();

const a2 = foo.bar();

+bar();

a = foo.bar();

bar();

a = foo.bar();

+bar();
```

## prints {"mode":"minify"}: code

```
const a1=foo.bar();bar();const a2=foo.bar();+bar();a=foo.bar();bar();a=foo.bar();+bar();
```

## prints {"mode":"copy"}: code

```
const a1=foo
  .bar()
  ;

bar();

const a2=foo
  .bar()
  ;

+bar();

a=foo
  .bar()
  ;

bar();

a=foo
  .bar()
  ;

+bar();

```
