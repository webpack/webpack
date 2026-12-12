## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] return[17,23] num[24,25] }[25,26] name[26,27] =[27,28] name[28,29] ([29,30] )[30,31] ;[31,32] function[32,40] name[41,42] ([42,43] )[43,44] {[44,45] name[45,46] ([46,47] )[47,48] ;[48,49] return[49,55] {[55,56] name[56,57] :[57,58] num[58,59] }[59,60] }[60,61] name[61,62] =[62,63] name[63,64] ([64,65] )[65,66] .[66,67] name[67,68] ;[68,69] function[69,77] name[78,79] ([79,80] )[80,81] {[81,82] name[82,83] ([83,84] )[84,85] ;[85,86] return[86,92] num[93,94] }[94,95] name[95,96] ([96,97] )[97,98] ,[98,99] name[99,100] ([100,101] )[101,102] ,[102,103] name[103,104] ([104,105] )[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,26]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="g"
      body[1]: ReturnStatement[17,25]
        argument: Literal[24,25] value=1 raw="1"
  body[1]: ExpressionStatement[26,32]
    expression: AssignmentExpression[26,31] operator="="
      left: Identifier[26,27] name="x"
      right: CallExpression[28,31]
        callee: Identifier[28,29] name="f"
  body[2]: FunctionDeclaration[32,61]
    id: Identifier[41,42] name="k"
    body: BlockStatement[44,61]
      body[0]: ExpressionStatement[45,49]
        expression: CallExpression[45,48]
          callee: Identifier[45,46] name="h"
      body[1]: ReturnStatement[49,60]
        argument: ObjectExpression[55,60]
          properties: Property[56,59] kind="init"
            key: Identifier[56,57] name="a"
            value: Literal[58,59] value=1 raw="1"
  body[3]: ExpressionStatement[61,69]
    expression: AssignmentExpression[61,68] operator="="
      left: Identifier[61,62] name="y"
      right: MemberExpression[63,68]
        object: CallExpression[63,66]
          callee: Identifier[63,64] name="k"
        property: Identifier[67,68] name="a"
  body[4]: FunctionDeclaration[69,95]
    id: Identifier[78,79] name="m"
    body: BlockStatement[81,95]
      body[0]: ExpressionStatement[82,86]
        expression: CallExpression[82,85]
          callee: Identifier[82,83] name="q"
      body[1]: ReturnStatement[86,94]
        argument: Literal[93,94] value=2 raw="2"
  body[5]: ExpressionStatement[95,106]
    expression: SequenceExpression[95,106]
      expressions[0]: CallExpression[95,98]
        callee: Identifier[95,96] name="a"
      expressions[1]: CallExpression[99,102]
        callee: Identifier[99,100] name="m"
      expressions[2]: CallExpression[103,106]
        callee: Identifier[103,104] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  g();
  return 1;
}
x = f();
function k() {
  h();
  return { a: 1 };
}
y = k().a;
function m() {
  q();
  return 2;
}
a(), m(), b();
```

## prints {"mode":"minify"}: code

```
function f(){g();return 1}x=f();function k(){h();return{a:1}}y=k().a;function m(){q();return 2}a(),m(),b();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
x=(g(),1),y=(h(),{a:1}).a,a(),q(),b();
```

## prints {"mode":"copy"}: code

```
function f(){g();return 1}x=f();function k(){h();return{a:1}}y=k().a;function m(){q();return 2}a(),m(),b()
```
