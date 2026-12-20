## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[27,28] return[29,35] }[36,37] if[38,40] ([41,42] name[42,43] )[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] else[50,54] name[55,56] ([56,57] name[57,58] )[58,59] ;[59,60] }[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,62]
      body[0]: FunctionDeclaration[15,37]
        id: Identifier[24,25] name="k"
        body: BlockStatement[27,37]
          body: ReturnStatement[29,35]
      body[1]: IfStatement[38,60]
        test: Identifier[42,43] name="a"
        consequent: ExpressionStatement[45,49]
          expression: CallExpression[45,48]
            callee: Identifier[45,46] name="k"
        alternate: ExpressionStatement[55,60]
          expression: CallExpression[55,59]
            callee: Identifier[55,56] name="g"
            arguments: Identifier[57,58] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  function k() {
    return;
  }
  if (a) k(); else g(a);
}
```

## prints {"mode":"minify"}: code

```
function f(a){function k(){return}if(a)k();else g(a)}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function f(n){n||g(n)}
```

## prints {"mode":"copy"}: code

```
function f(a){ function k(){ return } if (a) k(); else g(a); }

```
