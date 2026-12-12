## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] )[9,10] ;[10,11] else[12,16] if[17,19] ([20,21] name[21,22] )[22,23] {[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] }[31,32] function[33,41] name[42,43] ([43,44] )[44,45] {[45,46] if[47,49] ([50,51] name[51,52] )[52,53] return[54,60] name[61,62] ;[62,63] return[64,70] ;[70,71] }[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: IfStatement[0,32]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,11]
      expression: CallExpression[7,10]
        callee: Identifier[7,8] name="b"
    alternate: IfStatement[17,32]
      test: Identifier[21,22] name="c"
      consequent: BlockStatement[24,32]
        body: ExpressionStatement[26,30]
          expression: CallExpression[26,29]
            callee: Identifier[26,27] name="d"
  body[1]: FunctionDeclaration[33,73]
    id: Identifier[42,43] name="f"
    body: BlockStatement[45,73]
      body[0]: IfStatement[47,63]
        test: Identifier[51,52] name="x"
        consequent: ReturnStatement[54,63]
          argument: Identifier[61,62] name="y"
      body[1]: ReturnStatement[64,71]
```

## prints {"mode":"beautify"}: code

```
if (a) b(); else if (c) {
  d();
}
function f() {
  if (x) return y;
  return;
}
```

## prints {"mode":"minify"}: code

```
if(a)b();else if(c){d()}function f(){if(x)return y;return}
```

## prints {"mode":"copy"}: code

```
if (a) b(); else if (c) { d(); } function f(){ if (x) return y; return; }
```
