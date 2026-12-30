## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] return[24,30] }[30,31] name[31,32] ([32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,35]
      body[0]: IfStatement[14,31]
        test: Identifier[17,18] name="a"
        consequent: BlockStatement[19,31]
          body[0]: ExpressionStatement[20,24]
            expression: CallExpression[20,23]
              callee: Identifier[20,21] name="x"
          body[1]: ReturnStatement[24,30]
      body[1]: ExpressionStatement[31,34]
        expression: CallExpression[31,34]
          callee: Identifier[31,32] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) {
    x();
    return;
  }
  y();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a){x();return}y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"semicolons":false}}: code

```
function f(f){f?x():y()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a){x();return}y()}
```
