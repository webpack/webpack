## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] var[26,29] name[30,31] ;[31,32] throw[32,37] name[38,39] ([39,40] )[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,42]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: VariableDeclaration[26,32] kind="var"
        declarations: VariableDeclarator[30,31]
          id: Identifier[30,31] name="x"
      body[2]: ThrowStatement[32,41]
        argument: CallExpression[38,41]
          callee: Identifier[38,39] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  var x;
  throw g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;var x;throw g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r){if(!r)throw g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;var x;throw g()}
```
