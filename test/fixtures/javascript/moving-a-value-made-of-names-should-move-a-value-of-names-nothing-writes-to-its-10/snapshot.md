## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ;[23,24] name[24,25] =[25,26] num[26,27] ;[27,28] name[28,29] .[29,30] name[30,31] =[31,32] name[32,33] ;[33,34] return[34,40] name[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,43]
      body[0]: VariableDeclaration[16,24] kind="var"
        declarations: VariableDeclarator[20,23]
          id: Identifier[20,21] name="w"
          init: Identifier[22,23] name="o"
      body[1]: ExpressionStatement[24,28]
        expression: AssignmentExpression[24,27] operator="="
          left: Identifier[24,25] name="o"
          right: Literal[26,27] value=2 raw="2"
      body[2]: ExpressionStatement[28,34]
        expression: AssignmentExpression[28,33] operator="="
          left: MemberExpression[28,31]
            object: Identifier[28,29] name="t"
            property: Identifier[30,31] name="w"
          right: Identifier[32,33] name="w"
      body[3]: ReturnStatement[34,42]
        argument: Identifier[41,42] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = o;
  o = 2;
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=o;o=2;t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=o;o=2;t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){var w=o;return t.w=w,t}
```
