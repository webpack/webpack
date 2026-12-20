## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] do[13,15] {[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] continue[20,28] }[28,29] while[29,34] ([34,35] name[35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body: DoWhileStatement[13,37]
        body: BlockStatement[15,29]
          body[0]: ExpressionStatement[16,20]
            expression: CallExpression[16,19]
              callee: Identifier[16,17] name="x"
          body[1]: ContinueStatement[20,28]
        test: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  do {
    x();
    continue;
  } while (a);
}
```

## prints {"mode":"minify"}: code

```
function f(){do{x();continue}while(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){do{x()}while(a)}
```

## prints {"mode":"copy"}: code

```
function f(){do{x();continue}while(a)}
```
