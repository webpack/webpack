## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] .[23,24] name[24,25] ,[25,26] name[26,27] =[27,28] name[28,29] ==/!=/===/!==[29,32] void[32,36] num[37,38] &&[38,40] name[40,41] ;[41,42] name[42,43] .[43,44] name[44,45] =[45,46] num[46,47] ,[47,48] name[48,49] ([49,50] )[50,51] ,[51,52] name[52,53] .[53,54] name[54,55] =[55,56] name[56,57] ;[57,58] return[58,64] name[65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,67]
      body[0]: VariableDeclaration[16,42] kind="var"
        declarations[0]: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: MemberExpression[22,25]
            object: Identifier[22,23] name="o"
            property: Identifier[24,25] name="w"
        declarations[1]: VariableDeclarator[26,41]
          id: Identifier[26,27] name="w"
          init: LogicalExpression[28,41] operator="&&"
            left: BinaryExpression[28,38] operator="!=="
              left: Identifier[28,29] name="a"
              right: UnaryExpression[32,38] prefix operator="void"
                argument: Literal[37,38] value=0 raw="0"
            right: Identifier[40,41] name="a"
      body[1]: ExpressionStatement[42,58]
        expression: SequenceExpression[42,57]
          expressions[0]: AssignmentExpression[42,47] operator="="
            left: MemberExpression[42,45]
              object: Identifier[42,43] name="t"
              property: Identifier[44,45] name="x"
            right: Literal[46,47] value=1 raw="1"
          expressions[1]: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
          expressions[2]: AssignmentExpression[52,57] operator="="
            left: MemberExpression[52,55]
              object: Identifier[52,53] name="t"
              property: Identifier[54,55] name="w"
            right: Identifier[56,57] name="w"
      body[2]: ReturnStatement[58,66]
        argument: Identifier[65,66] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var a = o.w, w = a !== void 0 && a;
  t.x = 1, g(), t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var a=o.w,w=a!==void 0&&a;t.x=1,g(),t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var a=o.w,w=a!==void 0&&a;t.x=1,g(),t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){var a=o.w;return t.x=1,g(),t.w=a!==void 0&&a,t}
```
