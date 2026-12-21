## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] return[18,24] ;[24,25] else[25,29] {[29,30] num[30,31] ;[31,32] name[32,33] ([33,34] )[34,35] }[35,36] name[36,37] ([37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,40]
      body[0]: IfStatement[13,36]
        test: Identifier[16,17] name="x"
        consequent: ReturnStatement[18,25]
        alternate: BlockStatement[29,36]
          body[0]: ExpressionStatement[30,32]
            expression: Literal[30,31] value=1 raw="1"
          body[1]: ExpressionStatement[32,35]
            expression: CallExpression[32,35]
              callee: Identifier[32,33] name="g"
      body[1]: ExpressionStatement[36,39]
        expression: CallExpression[36,39]
          callee: Identifier[36,37] name="w"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (x) return; else {
    1;
    g();
  }
  w();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(x)return;else{1;g()}w()}
```

## prints {"mode":"copy"}: code

```
function f(){if(x)return;else{1;g()}w()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){x||(g(),w())}
```
