## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] if[19,21] ([21,22] name[22,23] ([23,24] )[24,25] )[25,26] name[26,27] =[27,28] num[28,29] ;[29,30] else[30,34] name[35,36] =[36,37] num[37,38] ;[38,39] return[39,45] name[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="x"
      body[1]: IfStatement[19,39]
        test: CallExpression[22,25]
          callee: Identifier[22,23] name="c"
        consequent: ExpressionStatement[26,30]
          expression: AssignmentExpression[26,29] operator="="
            left: Identifier[26,27] name="x"
            right: Literal[28,29] value=1 raw="1"
        alternate: ExpressionStatement[35,39]
          expression: AssignmentExpression[35,38] operator="="
            left: Identifier[35,36] name="x"
            right: Literal[37,38] value=1 raw="1"
      body[2]: ReturnStatement[39,47]
        argument: Identifier[46,47] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x;
  if (c()) x = 1; else x = 1;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(){var x;if(c())x=1;else x=1;return x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(){var x;return x=(c(),1),x}
```

## prints {"mode":"copy"}: code

```
function f(){var x;if(c())x=1;else x=1;return x}
```
