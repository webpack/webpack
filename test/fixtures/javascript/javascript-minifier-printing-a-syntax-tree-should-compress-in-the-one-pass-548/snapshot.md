## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] [[21,22] num[22,23] ,[23,24] num[24,25] ][25,26] ;[26,27] ([27,28] name[28,29] [[29,30] num[30,31] ][31,32] )[32,33] =[33,34] num[34,35] ;[35,36] name[36,37] ([37,38] name[38,39] [[39,40] num[40,41] ][41,42] ,[42,43] name[43,44] [[44,45] num[45,46] ][46,47] )[47,48] }[48,49] function[49,57] name[58,59] ([59,60] )[60,61] {[61,62] const[62,67] name[68,69] =[69,70] [[70,71] num[71,72] ,[72,73] num[73,74] ][74,75] ;[75,76] ([76,77] name[77,78] [[78,79] num[79,80] ][80,81] )[81,82] ++/--[82,84] ;[84,85] name[85,86] ([86,87] name[87,88] [[88,89] num[89,90] ][90,91] )[91,92] }[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,49]
      body[0]: VariableDeclaration[13,27] kind="const"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="a"
          init: ArrayExpression[21,26]
            elements[0]: Literal[22,23] value=1 raw="1"
            elements[1]: Literal[24,25] value=2 raw="2"
      body[1]: ExpressionStatement[27,36]
        expression: AssignmentExpression[27,35] operator="="
          left: MemberExpression[28,32] computed
            object: Identifier[28,29] name="a"
            property: Literal[30,31] value=0 raw="0"
          right: Literal[34,35] value=3 raw="3"
      body[2]: ExpressionStatement[36,48]
        expression: CallExpression[36,48]
          callee: Identifier[36,37] name="f"
          arguments[0]: MemberExpression[38,42] computed
            object: Identifier[38,39] name="a"
            property: Literal[40,41] value=0 raw="0"
          arguments[1]: MemberExpression[43,47] computed
            object: Identifier[43,44] name="a"
            property: Literal[45,46] value=1 raw="1"
  body[1]: FunctionDeclaration[49,93]
    id: Identifier[58,59] name="h"
    body: BlockStatement[61,93]
      body[0]: VariableDeclaration[62,76] kind="const"
        declarations: VariableDeclarator[68,75]
          id: Identifier[68,69] name="a"
          init: ArrayExpression[70,75]
            elements[0]: Literal[71,72] value=1 raw="1"
            elements[1]: Literal[73,74] value=2 raw="2"
      body[1]: ExpressionStatement[76,85]
        expression: UpdateExpression[76,84] operator="++"
          argument: MemberExpression[77,81] computed
            object: Identifier[77,78] name="a"
            property: Literal[79,80] value=0 raw="0"
      body[2]: ExpressionStatement[85,92]
        expression: CallExpression[85,92]
          callee: Identifier[85,86] name="f"
          arguments: MemberExpression[87,91] computed
            object: Identifier[87,88] name="a"
            property: Literal[89,90] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g() {
  const a = [1, 2];
  a[0] = 3;
  f(a[0], a[1]);
}
function h() {
  const a = [1, 2];
  a[0]++;
  f(a[0]);
}
```

## prints {"mode":"minify"}: code

```
function g(){const a=[1,2];a[0]=3;f(a[0],a[1])}function h(){const a=[1,2];a[0]++;f(a[0])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function g(){let a=[1,2];a[0]=3,f(a[0],a[1])}function h(){let a=[1,2];a[0]++,f(a[0])}
```

## prints {"mode":"copy"}: code

```
function g(){const a=[1,2];(a[0])=3;f(a[0],a[1])}function h(){const a=[1,2];(a[0])++;f(a[0])}
```
