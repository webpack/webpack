## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] void[16,20] function[21,29] ([29,30] )[30,31] {[31,32] num[32,33] }[33,34] ([34,35] )[35,36] ;[36,37] if[37,39] ([39,40] name[40,41] )[41,42] return[42,48] ;[48,49] if[49,51] ([51,52] name[52,53] )[53,54] name[54,55] ([55,56] )[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,58]
      body[0]: ExpressionStatement[16,37]
        expression: UnaryExpression[16,36] prefix operator="void"
          argument: CallExpression[21,36]
            callee: FunctionExpression[21,34]
              body: BlockStatement[31,34]
                body: ExpressionStatement[32,33]
                  expression: Literal[32,33] value=0 raw="0"
      body[1]: IfStatement[37,49]
        test: Identifier[40,41] name="a"
        consequent: ReturnStatement[42,49]
      body[2]: IfStatement[49,57]
        test: Identifier[52,53] name="b"
        consequent: ExpressionStatement[54,57]
          expression: CallExpression[54,57]
            callee: Identifier[54,55] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  void function () {
    0;
  }();
  if (a) return;
  if (b) g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){void function(){0}();if(a)return;if(b)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,i){if(!f&&i)g()}
```

## prints {"mode":"copy"}: code

```
function f(a,b){void function(){0}();if(a)return;if(b)g()}
```
