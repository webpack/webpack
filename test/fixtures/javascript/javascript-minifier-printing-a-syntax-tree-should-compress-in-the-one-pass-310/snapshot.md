## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] ;[23,24] new[24,27] name[28,29] .[29,30] name[30,31] ([31,32] name[32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="p"
    body: BlockStatement[15,35]
      body[0]: VariableDeclaration[16,24] kind="var"
        declarations: VariableDeclarator[20,23]
          id: Identifier[20,21] name="x"
          init: Identifier[22,23] name="p"
      body[1]: ExpressionStatement[24,34]
        expression: NewExpression[24,34]
          callee: MemberExpression[28,31]
            object: Identifier[28,29] name="o"
            property: Identifier[30,31] name="F"
          arguments: Identifier[32,33] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(o, p) {
  var x = p;
  new o.F(x);
}
```

## prints {"mode":"minify"}: code

```
function f(o,p){var x=p;new o.F(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,o){new n.F(o)}
```

## prints {"mode":"copy"}: code

```
function f(o,p){var x=p;new o.F(x)}
```
