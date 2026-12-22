## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ||[23,25] string[25,28|26,27]="x" ;[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] .[34,35] name[35,36] =[36,37] name[37,38] ;[38,39] return[39,45] name[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,48]
      body[0]: VariableDeclaration[16,29] kind="var"
        declarations: VariableDeclarator[20,28]
          id: Identifier[20,21] name="w"
          init: LogicalExpression[22,28] operator="||"
            left: Identifier[22,23] name="o"
            right: Literal[25,28] value="x" raw="\"x\""
      body[1]: ExpressionStatement[29,33]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="g"
      body[2]: ExpressionStatement[33,39]
        expression: AssignmentExpression[33,38] operator="="
          left: MemberExpression[33,36]
            object: Identifier[33,34] name="t"
            property: Identifier[35,36] name="w"
          right: Identifier[37,38] name="w"
      body[3]: ReturnStatement[39,47]
        argument: Identifier[46,47] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(o, t) {
  var w = o || "x";
  g();
  t.w = w;
  return t;
}
```

## prints {"mode":"minify"}: code

```
function f(o,t){var w=o||"x";g();t.w=w;return t}
```

## prints {"mode":"copy"}: code

```
function f(o,t){var w=o||"x";g();t.w=w;return t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(o,t){return g(),t.w=o||"x",t}
```
