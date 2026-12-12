## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] name[25,26] ;[26,27] name[28,37] [[37,38] num[38,39] ][39,40] =[41,42] num[43,44] ;[44,45] return[46,52] name[53,54] }[55,56] name[57,58] ([58,59] num[59,60] )[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="e"
    body: BlockStatement[13,56]
      body[0]: VariableDeclaration[15,27] kind="const"
        declarations: VariableDeclarator[21,26]
          id: Identifier[21,22] name="s"
          init: Identifier[25,26] name="e"
      body[1]: ExpressionStatement[28,45]
        expression: AssignmentExpression[28,44] operator="="
          left: MemberExpression[28,40] computed
            object: Identifier[28,37] name="arguments"
            property: Literal[38,39] value=0 raw="0"
          right: Literal[43,44] value=2 raw="2"
      body[2]: ReturnStatement[46,54]
        argument: Identifier[53,54] name="s"
  body[1]: ExpressionStatement[57,61]
    expression: CallExpression[57,61]
      callee: Identifier[57,58] name="h"
      arguments: Literal[59,60] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function h(e) {
  const s = e;
  arguments[0] = 2;
  return s;
}
h(1);
```

## prints {"mode":"minify"}: code

```
function h(e){const s=e;arguments[0]=2;return s}h(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function h(n){let e=n;return arguments[0]=2,e}h(1);
```

## prints {"mode":"copy"}: code

```
function h(e){ const s = e; arguments[0] = 2; return s } h(1)
```
