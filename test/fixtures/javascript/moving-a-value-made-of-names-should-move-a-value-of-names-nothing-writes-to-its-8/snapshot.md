## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] +/-[22,23] name[23,24] ;[24,25] name[25,26] ([26,27] )[27,28] ;[28,29] name[29,30] .[30,31] name[31,32] =[32,33] name[33,34] ;[34,35] return[35,41] name[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,44]
      body[0]: VariableDeclaration[16,25] kind="var"
        declarations: VariableDeclarator[20,24]
          id: Identifier[20,21] name="w"
          init: UnaryExpression[22,24] prefix operator="-"
            argument: Identifier[23,24] name="o"
      body[1]: ExpressionStatement[25,29]
        expression: CallExpression[25,28]
          callee: Identifier[25,26] name="g"
      body[2]: ExpressionStatement[29,35]
        expression: AssignmentExpression[29,34] operator="="
          left: MemberExpression[29,32]
            object: Identifier[29,30] name="t"
            property: Identifier[31,32] name="w"
          right: Identifier[33,34] name="w"
      body[3]: ReturnStatement[35,43]
        argument: Identifier[42,43] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = -o;
  g();
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=-o;g();t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=-o;g();t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){var w=-o;return g(),t.w=w,t}
```
