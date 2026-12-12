## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] {[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] continue[25,33] comment[33,41|35,39|33,35]/* }[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body: ForStatement[13,42]
        body: BlockStatement[20,42]
          body[0]: ExpressionStatement[21,25]
            expression: CallExpression[21,24]
              callee: Identifier[21,22] name="x"
          body[1]: ContinueStatement[25,33]
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) {
    x();
    continue;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;){x();continue}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;){x();continue;/*! c */}}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;){x();continue/*! c */}}
```
