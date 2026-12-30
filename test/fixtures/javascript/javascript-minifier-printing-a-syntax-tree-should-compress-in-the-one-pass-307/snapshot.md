## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ;[23,24] name[24,25] .[25,26] name[26,27] ([27,28] name[28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,31]
      body[0]: VariableDeclaration[16,24] kind="var"
        declarations: VariableDeclarator[20,23]
          id: Identifier[20,21] name="x"
          init: Identifier[22,23] name="p"
      body[1]: ExpressionStatement[24,30]
        expression: CallExpression[24,30]
          callee: MemberExpression[24,27]
            object: Identifier[24,25] name="o"
            property: Identifier[26,27] name="f"
          arguments: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(o, p) {
  var x = p;
  o.f(x);
}
```

## prints {"mode":"minify"}: code

```
function f(o,p){var x=p;o.f(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,o){f.f(o)}
```

## prints {"mode":"copy"}: code

```
function f(o,p){var x=p;o.f(x)}
```
