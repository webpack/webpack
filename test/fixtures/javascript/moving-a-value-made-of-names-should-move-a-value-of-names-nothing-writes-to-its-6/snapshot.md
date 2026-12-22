## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] num[24,25] ;[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] name[30,31] .[31,32] name[32,33] =[33,34] name[34,35] ;[35,36] return[36,42] name[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,45]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="w"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="o"
            right: Literal[24,25] value=1 raw="1"
      body[1]: ExpressionStatement[26,30]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="g"
      body[2]: ExpressionStatement[30,36]
        expression: AssignmentExpression[30,35] operator="="
          left: MemberExpression[30,33]
            object: Identifier[30,31] name="t"
            property: Identifier[32,33] name="w"
          right: Identifier[34,35] name="w"
      body[3]: ReturnStatement[36,44]
        argument: Identifier[43,44] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = o + 1;
  g();
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=o+1;g();t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=o+1;g();t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){var w=o+1;return g(),t.w=w,t}
```
