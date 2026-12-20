## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] num[21,22] ;[22,23] name[23,24] =[24,25] num[25,26] ;[26,27] return[27,33] num[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,36]
      body[0]: VariableDeclaration[13,23] kind="const"
        declarations: VariableDeclarator[19,22]
          id: Identifier[19,20] name="e"
          init: Literal[21,22] value=2 raw="2"
      body[1]: ExpressionStatement[23,27]
        expression: AssignmentExpression[23,26] operator="="
          left: Identifier[23,24] name="e"
          right: Literal[25,26] value=1 raw="1"
      body[2]: ReturnStatement[27,35]
        argument: Literal[34,35] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function m() {
  const e = 2;
  e = 1;
  return 3;
}
```

## prints {"mode":"minify"}: code

```
function m(){const e=2;e=1;return 3}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(){const n=2;return n=1,3}
```

## prints {"mode":"copy"}: code

```
function m(){const e=2;e=1;return 3}
```
