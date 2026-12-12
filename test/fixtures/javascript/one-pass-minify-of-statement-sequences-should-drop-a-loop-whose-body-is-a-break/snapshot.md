## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] for[14,17] ([17,18] ;[18,19] ;[19,20] )[20,21] {[21,22] break[22,27] }[27,28] while[28,33] ([33,34] num[34,35] )[35,36] break[36,41] ;[41,42] for[42,45] ([45,46] ;[46,47] name[47,48] ;[48,49] name[49,50] ([50,51] )[51,52] )[52,53] break[53,58] ;[58,59] name[59,60] ([60,61] )[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,63]
      body[0]: ForStatement[14,28]
        body: BlockStatement[21,28]
          body: BreakStatement[22,27]
      body[1]: WhileStatement[28,42]
        test: Literal[34,35] value=1 raw="1"
        body: BreakStatement[36,42]
      body[2]: ForStatement[42,59]
        test: Identifier[47,48] name="a"
        update: CallExpression[49,52]
          callee: Identifier[49,50] name="f"
        body: BreakStatement[53,59]
      body[3]: ExpressionStatement[59,62]
        expression: CallExpression[59,62]
          callee: Identifier[59,60] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  for (;;) {
    break;
  }
  while (1) break;
  for (;a; f()) break;
  g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){for(;;){break}while(1)break;for(;a;f())break;g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){g()}
```

## prints {"mode":"copy"}: code

```
function f(a){for(;;){break}while(1)break;for(;a;f())break;g()}
```
