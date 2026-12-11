## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[4,6] {[6,7] if[7,9] ([9,10] name[10,11] )[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] else[16,20] name[21,22] ([22,23] )[23,24] ;[24,25] return[25,31] name[32,33] }[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: CallExpression[0,35]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,34]
        body: BlockStatement[6,34]
          body[0]: IfStatement[7,25]
            test: Identifier[10,11] name="s"
            consequent: ExpressionStatement[12,16]
              expression: CallExpression[12,15]
                callee: Identifier[12,13] name="a"
            alternate: ExpressionStatement[21,25]
              expression: CallExpression[21,24]
                callee: Identifier[21,22] name="b"
          body[1]: ReturnStatement[25,33]
            argument: Identifier[32,33] name="x"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    if (s) a(); else b();
    return x;
  }
);
```

## prints {"mode":"minify"}: code

```
f(()=>{if(s)a();else b();return x});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(()=>(s?a():b(),x));
```

## prints {"mode":"copy"}: code

```
f(()=>{if(s)a();else b();return x})
```
