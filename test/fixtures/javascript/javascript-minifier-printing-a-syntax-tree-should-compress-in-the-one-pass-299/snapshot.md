## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] {[21,22] void[22,26] function[27,35] ([35,36] )[36,37] {[37,38] num[38,39] }[39,40] ([40,41] )[41,42] ;[42,43] name[43,44] ([44,45] )[45,46] ;[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,52]
      body: IfStatement[16,51]
        test: Identifier[19,20] name="x"
        consequent: BlockStatement[21,51]
          body[0]: ExpressionStatement[22,43]
            expression: UnaryExpression[22,42] prefix operator="void"
              argument: CallExpression[27,42]
                callee: FunctionExpression[27,40]
                  body: BlockStatement[37,40]
                    body: ExpressionStatement[38,39]
                      expression: Literal[38,39] value=0 raw="0"
          body[1]: ExpressionStatement[43,47]
            expression: CallExpression[43,46]
              callee: Identifier[43,44] name="g"
          body[2]: ExpressionStatement[47,50]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  if (x) {
    void function () {
      0;
    }();
    g();
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){if(x){void function(){0}();g();g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,i){if(f)i(),i()}
```

## prints {"mode":"copy"}: code

```
function f(x,g){if(x){void function(){0}();g();g()}}
```
