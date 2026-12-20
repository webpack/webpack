## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] name[19,22] name[23,24] =[24,25] name[25,26] ([26,27] )[27,28] ,[28,29] name[29,30] =[30,31] name[31,32] ([32,33] )[33,34] }[34,35] else[35,39] name[40,41] ([41,42] )[42,43] ;[43,44] for[44,47] ([47,48] ;[48,49] ;[49,50] )[50,51] {[51,52] name[52,55] name[56,57] =[57,58] name[58,59] ([59,60] )[60,61] ;[61,62] name[62,63] ([63,64] name[64,65] ,[65,66] name[66,67] )[67,68] }[68,69] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: FunctionDeclaration[0,70]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,70]
      body[0]: IfStatement[13,44]
        test: Identifier[16,17] name="x"
        consequent: BlockStatement[18,35]
          body: VariableDeclaration[19,34] kind="let"
            declarations[0]: VariableDeclarator[23,28]
              id: Identifier[23,24] name="a"
              init: CallExpression[25,28]
                callee: Identifier[25,26] name="f"
            declarations[1]: VariableDeclarator[29,34]
              id: Identifier[29,30] name="b"
              init: CallExpression[31,34]
                callee: Identifier[31,32] name="g"
        alternate: ExpressionStatement[40,44]
          expression: CallExpression[40,43]
            callee: Identifier[40,41] name="h"
      body[1]: ForStatement[44,69]
        body: BlockStatement[51,69]
          body[0]: VariableDeclaration[52,62] kind="let"
            declarations: VariableDeclarator[56,61]
              id: Identifier[56,57] name="q"
              init: CallExpression[58,61]
                callee: Identifier[58,59] name="f"
          body[1]: ExpressionStatement[62,68]
            expression: CallExpression[62,68]
              callee: Identifier[62,63] name="g"
              arguments[0]: Identifier[64,65] name="q"
              arguments[1]: Identifier[66,67] name="q"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) {
    let a = f(), b = g();
  } else h();
  for (;;) {
    let q = f();
    g(q, q);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x){let a=f(),b=g()}else h();for(;;){let q=f();g(q,q)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(x)f(),g();else h();for(;;){let e=f();g(e,e)}}
```

## prints {"mode":"copy"}: code

```
function f(){if(x){let a=f(),b=g()}else h();for(;;){let q=f();g(q,q)}}
```
