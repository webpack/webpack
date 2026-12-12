## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] while[15,20] ([20,21] name[21,22] )[22,23] {[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] continue[28,36] name[37,38] }[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body: LabeledStatement[13,39]
        label: Identifier[13,14] name="l"
        body: WhileStatement[15,39]
          test: Identifier[21,22] name="a"
          body: BlockStatement[23,39]
            body[0]: ExpressionStatement[24,28]
              expression: CallExpression[24,27]
                callee: Identifier[24,25] name="x"
            body[1]: ContinueStatement[28,38]
              label: Identifier[37,38] name="l"
```

## prints {"mode":"beautify"}: code

```
function f() {
  l: while (a) {
    x();
    continue l;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){l:while(a){x();continue l}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;a;)x()}
```

## prints {"mode":"copy"}: code

```
function f(){l:while(a){x();continue l}}
```
