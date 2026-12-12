## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[4,6] {[6,7] if[7,9] ([9,10] name[10,11] )[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] return[20,26] name[27,28] }[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: CallExpression[0,30]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,29]
        body: BlockStatement[6,29]
          body[0]: IfStatement[7,16]
            test: Identifier[10,11] name="q"
            consequent: ExpressionStatement[12,16]
              expression: CallExpression[12,15]
                callee: Identifier[12,13] name="y"
          body[1]: ExpressionStatement[16,20]
            expression: CallExpression[16,19]
              callee: Identifier[16,17] name="a"
          body[2]: ReturnStatement[20,28]
            argument: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    if (q) y();
    a();
    return b;
  }
);
```

## prints {"mode":"minify"}: code

```
f(()=>{if(q)y();a();return b});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(()=>{q&&y(),a();return b});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
f(()=>{q&&y(),a();return b});
```

## prints {"mode":"copy"}: code

```
f(()=>{if(q)y();a();return b})
```
