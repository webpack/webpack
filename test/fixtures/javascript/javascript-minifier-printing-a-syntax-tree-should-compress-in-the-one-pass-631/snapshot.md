## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] comment[21,28|23,26|21,23]/* for[28,31] ([31,32] ;[32,33] name[33,34] </>/<=/>=[34,35] num[35,36] ;[36,37] name[37,38] ++/--[38,40] )[40,41] name[41,44] ([44,45] name[45,46] )[46,47] }[47,48] function[48,56] name[57,58] ([58,59] )[59,60] {[60,61] var[61,64] name[65,66] =[66,67] num[67,68] ;[68,69] for[69,72] ([72,73] ;[73,74] name[74,75] </>/<=/>=[75,76] num[76,77] ;[77,78] name[78,79] ++/--[79,81] )[81,82] name[82,85] ([85,86] name[86,87] )[87,88] }[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="a"
          init: Literal[19,20] value=0 raw="0"
      body[1]: ForStatement[28,47]
        test: BinaryExpression[33,36] operator="<"
          left: Identifier[33,34] name="a"
          right: Literal[35,36] value=9 raw="9"
        update: UpdateExpression[37,40] operator="++"
          argument: Identifier[37,38] name="a"
        body: ExpressionStatement[41,47]
          expression: CallExpression[41,47]
            callee: Identifier[41,44] name="use"
            arguments: Identifier[45,46] name="a"
  body[1]: FunctionDeclaration[48,89]
    id: Identifier[57,58] name="h"
    body: BlockStatement[60,89]
      body[0]: VariableDeclaration[61,69] kind="var"
        declarations: VariableDeclarator[65,68]
          id: Identifier[65,66] name="a"
          init: Literal[67,68] value=0 raw="0"
      body[1]: ForStatement[69,88]
        test: BinaryExpression[74,77] operator="<"
          left: Identifier[74,75] name="a"
          right: Literal[76,77] value=9 raw="9"
        update: UpdateExpression[78,81] operator="++"
          argument: Identifier[78,79] name="a"
        body: ExpressionStatement[82,88]
          expression: CallExpression[82,88]
            callee: Identifier[82,85] name="use"
            arguments: Identifier[86,87] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = 0;
  for (;a < 9; a++) use(a);
}
function h() {
  var a = 0;
  for (;a < 9; a++) use(a);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=0;for(;a<9;a++)use(a)}function h(){var a=0;for(;a<9;a++)use(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
function f(){var a=0;/* c */for(;a<9;a++)use(a)}function h(){for(var a=0;a<9;a++)use(a)}
```

## prints {"mode":"copy"}: code

```
function f(){var a=0;/* c */for(;a<9;a++)use(a)}function h(){var a=0;for(;a<9;a++)use(a)}
```
