## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] ;[27,28] for[28,31] ([31,32] var[32,35] name[36,37] name[38,40] name[41,42] )[42,43] name[43,44] ([44,45] name[45,46] )[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,48]
      body[0]: IfStatement[16,28]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,28]
      body[1]: ForOfStatement[28,47]
        left: VariableDeclaration[32,37] kind="var"
          declarations: VariableDeclarator[36,37]
            id: Identifier[36,37] name="k"
        right: Identifier[41,42] name="o"
        body: ExpressionStatement[43,47]
          expression: CallExpression[43,47]
            callee: Identifier[43,44] name="g"
            arguments: Identifier[45,46] name="k"
```

## prints {"mode":"beautify"}: code

```
function f(a, o) {
  if (a) return;
  for (var k of o) g(k);
}
```

## prints {"mode":"minify"}: code

```
function f(a,o){if(a)return;for(var k of o)g(k)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,o){if(!f)for(var r of o)g(r)}
```

## prints {"mode":"copy"}: code

```
function f(a,o){if(a)return;for(var k of o)g(k)}
```
