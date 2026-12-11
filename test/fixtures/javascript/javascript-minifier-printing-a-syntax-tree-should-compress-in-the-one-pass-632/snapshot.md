## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] string[19,22|20,21]="x" in[22,24] name[25,26] ;[26,27] for[27,30] ([30,31] ;[31,32] ;[32,33] name[33,34] ++/--[34,36] )[36,37] name[37,40] ([40,41] name[41,42] )[42,43] }[43,44] function[44,52] name[53,54] ([54,55] )[55,56] {[56,57] name[57,58] =[58,59] string[59,62|60,61]="x" in[62,64] name[65,66] ;[66,67] for[67,70] ([70,71] ;[71,72] ;[72,73] )[73,74] name[74,77] ([77,78] )[78,79] }[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body[0]: VariableDeclaration[13,27] kind="var"
        declarations: VariableDeclarator[17,26]
          id: Identifier[17,18] name="a"
          init: BinaryExpression[19,26] operator="in"
            left: Literal[19,22] value="x" raw="\"x\""
            right: Identifier[25,26] name="o"
      body[1]: ForStatement[27,43]
        update: UpdateExpression[33,36] operator="++"
          argument: Identifier[33,34] name="a"
        body: ExpressionStatement[37,43]
          expression: CallExpression[37,43]
            callee: Identifier[37,40] name="use"
            arguments: Identifier[41,42] name="a"
  body[1]: FunctionDeclaration[44,80]
    id: Identifier[53,54] name="h"
    body: BlockStatement[56,80]
      body[0]: ExpressionStatement[57,67]
        expression: AssignmentExpression[57,66] operator="="
          left: Identifier[57,58] name="a"
          right: BinaryExpression[59,66] operator="in"
            left: Literal[59,62] value="x" raw="\"x\""
            right: Identifier[65,66] name="o"
      body[1]: ForStatement[67,79]
        body: ExpressionStatement[74,79]
          expression: CallExpression[74,79]
            callee: Identifier[74,77] name="use"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = "x" in o;
  for (;;a++) use(a);
}
function h() {
  a = "x" in o;
  for (;;) use();
}
```

## prints {"mode":"minify"}: code

```
function f(){var a="x"in o;for(;;a++)use(a)}function h(){a="x"in o;for(;;)use()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(var n=("x"in o);;n++)use(n)}function h(){a="x"in o;for(;;)use()}
```

## prints {"mode":"copy"}: code

```
function f(){var a="x"in o;for(;;a++)use(a)}function h(){a="x"in o;for(;;)use()}
```
