## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] ([19,20] name[20,21] =[21,22] num[22,23] ,[23,24] num[24,25] )[25,26] }[26,27] function[27,35] name[36,37] ([37,38] )[38,39] {[39,40] var[40,43] name[44,45] ;[45,46] name[46,47] ([47,48] )[48,49] ,[49,50] ([50,51] name[51,52] =[52,53] num[53,54] ,[54,55] num[55,56] )[56,57] ,[57,58] name[58,59] ([59,60] )[60,61] }[61,62] function[62,70] name[71,72] ([72,73] )[73,74] {[74,75] var[75,78] name[79,80] ;[80,81] for[81,84] ([84,85] ([85,86] name[86,87] =[87,88] num[88,89] ,[89,90] num[90,91] )[91,92] ;[92,93] ;[93,94] )[94,95] ;[95,96] }[96,97] end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body[0]: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,27]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="a"
      body[1]: ExpressionStatement[19,26]
        expression: SequenceExpression[20,25]
          expressions[0]: AssignmentExpression[20,23] operator="="
            left: Identifier[20,21] name="a"
            right: Literal[22,23] value=1 raw="1"
          expressions[1]: Literal[24,25] value=2 raw="2"
  body[1]: FunctionDeclaration[27,62]
    id: Identifier[36,37] name="g"
    body: BlockStatement[39,62]
      body[0]: VariableDeclaration[40,46] kind="var"
        declarations: VariableDeclarator[44,45]
          id: Identifier[44,45] name="a"
      body[1]: ExpressionStatement[46,61]
        expression: SequenceExpression[46,61]
          expressions[0]: CallExpression[46,49]
            callee: Identifier[46,47] name="x"
          expressions[1]: SequenceExpression[51,56]
            expressions[0]: AssignmentExpression[51,54] operator="="
              left: Identifier[51,52] name="a"
              right: Literal[53,54] value=1 raw="1"
            expressions[1]: Literal[55,56] value=2 raw="2"
          expressions[2]: CallExpression[58,61]
            callee: Identifier[58,59] name="y"
  body[2]: FunctionDeclaration[62,97]
    id: Identifier[71,72] name="h"
    body: BlockStatement[74,97]
      body[0]: VariableDeclaration[75,81] kind="var"
        declarations: VariableDeclarator[79,80]
          id: Identifier[79,80] name="a"
      body[1]: ForStatement[81,96]
        init: SequenceExpression[86,91]
          expressions[0]: AssignmentExpression[86,89] operator="="
            left: Identifier[86,87] name="a"
            right: Literal[88,89] value=1 raw="1"
          expressions[1]: Literal[90,91] value=2 raw="2"
        body: EmptyStatement[95,96]
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a;
  a = 1, 2;
}
function g() {
  var a;
  x(), a = 1, 2, y();
}
function h() {
  var a;
  for (a = 1, 2; ;) ;
}
```

## prints {"mode":"minify"}: code

```
function f(){var a;a=1,2}function g(){var a;x(),a=1,2,y()}function h(){var a;for(a=1,2;;);}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function f(){}function g(){x(),y()}function h(){for(;;);}
```

## prints {"mode":"copy"}: code

```
function f(){var a;(a=1,2)}function g(){var a;x(),(a=1,2),y()}function h(){var a;for((a=1,2);;);}
```
