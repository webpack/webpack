## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] for[8,11] ([11,12] ;[12,13] name[13,14] </>/<=/>=[14,15] name[15,16] ;[16,17] name[17,18] ++/--[18,20] )[20,21] name[21,24] ([24,25] )[25,26] ;[26,27] if[27,29] ([29,30] name[30,31] )[31,32] {[32,33] var[33,36] name[37,38] ;[38,39] for[39,42] ([42,43] name[43,44] in[45,47] name[48,49] )[49,50] name[50,53] ([53,54] )[54,55] }[55,56] class[56,61] name[62,63] {[63,64] name[64,70] {[70,71] var[71,74] name[75,76] =[76,77] num[77,78] ;[78,79] for[79,82] ([82,83] ;[83,84] name[84,85] </>/<=/>=[85,86] name[86,87] ;[87,88] name[88,89] ++/--[89,91] )[91,92] name[92,95] ([95,96] )[96,97] }[97,98] }[98,99] name[99,102] ([102,103] name[103,104] )[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=0 raw="0"
  body[1]: ForStatement[8,27]
    test: BinaryExpression[13,16] operator="<"
      left: Identifier[13,14] name="c"
      right: Identifier[15,16] name="b"
    update: UpdateExpression[17,20] operator="++"
      argument: Identifier[17,18] name="c"
    body: ExpressionStatement[21,27]
      expression: CallExpression[21,26]
        callee: Identifier[21,24] name="use"
  body[2]: IfStatement[27,56]
    test: Identifier[30,31] name="x"
    consequent: BlockStatement[32,56]
      body[0]: VariableDeclaration[33,39] kind="var"
        declarations: VariableDeclarator[37,38]
          id: Identifier[37,38] name="d"
      body[1]: ForInStatement[39,55]
        left: Identifier[43,44] name="d"
        right: Identifier[48,49] name="b"
        body: ExpressionStatement[50,55]
          expression: CallExpression[50,55]
            callee: Identifier[50,53] name="use"
  body[3]: ClassDeclaration[56,99]
    id: Identifier[62,63] name="C"
    body: ClassBody[63,99]
      body: StaticBlock[64,98]
        body[0]: VariableDeclaration[71,79] kind="var"
          declarations: VariableDeclarator[75,78]
            id: Identifier[75,76] name="e"
            init: Literal[77,78] value=0 raw="0"
        body[1]: ForStatement[79,97]
          test: BinaryExpression[84,87] operator="<"
            left: Identifier[84,85] name="c"
            right: Identifier[86,87] name="b"
          update: UpdateExpression[88,91] operator="++"
            argument: Identifier[88,89] name="c"
          body: ExpressionStatement[92,97]
            expression: CallExpression[92,97]
              callee: Identifier[92,95] name="use"
  body[4]: ExpressionStatement[99,105]
    expression: CallExpression[99,105]
      callee: Identifier[99,102] name="use"
      arguments: Identifier[103,104] name="C"
```

## prints {"mode":"beautify"}: code

```
var a = 0;
for (;c < b; c++) use();
if (x) {
  var d;
  for (d in b) use();
}
class C {
  static {
    var e = 0;
    for (;c < b; c++) use();
  }
}
use(C);
```

## prints {"mode":"minify"}: code

```
var a=0;for(;c<b;c++)use();if(x){var d;for(d in b)use()}class C{static{var e=0;for(;c<b;c++)use()}}use(C);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(var a=0;c<b;c++)use();if(x)for(var d in b)use();class C{static{for(;c<b;c++)use()}}use(C);
```

## prints {"mode":"copy"}: code

```
var a=0;for(;c<b;c++)use();if(x){var d;for(d in b)use()}class C{static{var e=0;for(;c<b;c++)use()}}use(C)
```
