## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] !/~[19,20] ([20,21] name[21,22] ||[22,24] name[24,25] )[25,26] )[26,27] return[27,33] ;[33,34] if[34,36] ([36,37] name[37,38] )[38,39] name[39,40] ([40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,43]
      body[0]: IfStatement[16,34]
        test: UnaryExpression[19,26] prefix operator="!"
          argument: LogicalExpression[21,25] operator="||"
            left: Identifier[21,22] name="a"
            right: Identifier[24,25] name="b"
        consequent: ReturnStatement[27,34]
      body[1]: IfStatement[34,42]
        test: Identifier[37,38] name="b"
        consequent: ExpressionStatement[39,42]
          expression: CallExpression[39,42]
            callee: Identifier[39,40] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (!(a || b)) return;
  if (b) g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(!(a||b))return;if(b)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,b){if((f||b)&&b)g()}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(!(a||b))return;if(b)g()}
```
