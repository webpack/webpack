## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] name[25,26] ([26,27] )[27,28] ;[28,29] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,33]
      body[0]: IfStatement[13,25]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
      body[1]: ExpressionStatement[25,29]
        expression: CallExpression[25,28]
          callee: Identifier[25,26] name="a"
      body[2]: ExpressionStatement[29,32]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return;
  a();
  b();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;a();b()}
```

## prints {"mode":"beautify","compress":{}}: code

```
function f() {
  if (x) return;
  a(),
  b();
}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;a();b()}
```
