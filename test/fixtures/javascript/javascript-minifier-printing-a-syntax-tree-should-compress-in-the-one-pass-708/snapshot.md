## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] {[20,21] if[21,23] ([23,24] name[24,26] )[26,27] continue[27,35] ;[35,36] name[36,38] ([38,39] )[39,40] ;[40,41] name[41,43] ([43,44] )[44,45] }[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body: ForStatement[13,46]
        body: BlockStatement[20,46]
          body[0]: IfStatement[21,36]
            test: Identifier[24,26] name="xx"
            consequent: ContinueStatement[27,36]
          body[1]: ExpressionStatement[36,41]
            expression: CallExpression[36,40]
              callee: Identifier[36,38] name="yy"
          body[2]: ExpressionStatement[41,45]
            expression: CallExpression[41,45]
              callee: Identifier[41,43] name="zz"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) {
    if (xx) continue;
    yy();
    zz();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;){if(xx)continue;yy();zz()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"source":"a.js"}: code

```
function f(){for(;;)xx||(yy(),zz())}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;){if(xx)continue;yy();zz()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){for(;;)xx||(yy(),zz())}
```
