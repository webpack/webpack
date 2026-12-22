## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ==/!=/===/!==[23,25] num[25,26] ;[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] name[31,32] .[32,33] name[33,34] =[34,35] name[35,36] ;[36,37] return[37,43] name[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,46]
      body[0]: VariableDeclaration[16,27] kind="var"
        declarations: VariableDeclarator[20,26]
          id: Identifier[20,21] name="w"
          init: BinaryExpression[22,26] operator="=="
            left: Identifier[22,23] name="o"
            right: Literal[25,26] value=1 raw="1"
      body[1]: ExpressionStatement[27,31]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="g"
      body[2]: ExpressionStatement[31,37]
        expression: AssignmentExpression[31,36] operator="="
          left: MemberExpression[31,34]
            object: Identifier[31,32] name="t"
            property: Identifier[33,34] name="w"
          right: Identifier[35,36] name="w"
      body[3]: ReturnStatement[37,45]
        argument: Identifier[44,45] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = o == 1;
  g();
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=o==1;g();t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=o==1;g();t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){var w=o==1;return g(),t.w=w,t}
```
