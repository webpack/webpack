## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] while[13,18] ([18,19] name[19,22] )[22,23] {[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] name[28,29] ([29,30] )[30,31] ;[31,32] continue[32,40] }[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body: WhileStatement[13,41]
        test: Identifier[19,22] name="foo"
        body: BlockStatement[23,41]
          body[0]: ExpressionStatement[24,28]
            expression: CallExpression[24,27]
              callee: Identifier[24,25] name="x"
          body[1]: ExpressionStatement[28,32]
            expression: CallExpression[28,31]
              callee: Identifier[28,29] name="y"
          body[2]: ContinueStatement[32,40]
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (foo) {
    x();
    y();
    continue;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){while(foo){x();y();continue}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;foo;)x(),y()}
```

## prints {"mode":"copy"}: code

```
function f(){while(foo){x();y();continue}}
```
