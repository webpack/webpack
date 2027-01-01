## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] name[19,20] ([20,21] )[21,22] ,[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] return[27,33] !/~[33,34] num[34,35] }[35,36] if[36,38] ([38,39] name[39,40] )[40,41] {[41,42] name[42,43] ([43,44] )[44,45] ;[45,46] return[46,52] !/~[52,53] num[53,54] ;[54,55] name[55,56] ([56,57] )[57,58] }[58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="x"
    body: BlockStatement[12,60]
      body[0]: IfStatement[13,36]
        test: Identifier[16,17] name="c"
        consequent: BlockStatement[18,36]
          body[0]: ExpressionStatement[19,27]
            expression: SequenceExpression[19,26]
              expressions[0]: CallExpression[19,22]
                callee: Identifier[19,20] name="a"
              expressions[1]: CallExpression[23,26]
                callee: Identifier[23,24] name="b"
          body[1]: ReturnStatement[27,35]
            argument: UnaryExpression[33,35] prefix operator="!"
              argument: Literal[34,35] value=1 raw="1"
      body[1]: IfStatement[36,59]
        test: Identifier[39,40] name="d"
        consequent: BlockStatement[41,59]
          body[0]: ExpressionStatement[42,46]
            expression: CallExpression[42,45]
              callee: Identifier[42,43] name="k"
          body[1]: ReturnStatement[46,55]
            argument: UnaryExpression[52,54] prefix operator="!"
              argument: Literal[53,54] value=1 raw="1"
          body[2]: ExpressionStatement[55,58]
            expression: CallExpression[55,58]
              callee: Identifier[55,56] name="g"
```

## prints {"mode":"beautify"}: code

```
function x() {
  if (c) {
    a(), b();
    return !1;
  }
  if (d) {
    k();
    return !1;
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function x(){if(c){a(),b();return!1}if(d){k();return!1;g()}}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":{"toplevel":false}}: code

```
function x(){if(c)return a(),b(),!1;if(d){return k(),!1;g()}}
```

## prints {"mode":"copy"}: code

```
function x(){if(c){a(),b();return!1}if(d){k();return!1;g()}}
```
