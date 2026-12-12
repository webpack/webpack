## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[4,6] {[6,7] name[7,8] ?[8,9] name[9,10] ([10,11] )[11,12] :[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] return[17,23] name[24,25] }[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: CallExpression[0,27]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,26]
        body: BlockStatement[6,26]
          body[0]: ExpressionStatement[7,17]
            expression: ConditionalExpression[7,16]
              test: Identifier[7,8] name="s"
              consequent: CallExpression[9,12]
                callee: Identifier[9,10] name="a"
              alternate: CallExpression[13,16]
                callee: Identifier[13,14] name="b"
          body[1]: ReturnStatement[17,25]
            argument: Identifier[24,25] name="x"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    s ? a() : b();
    return x;
  }
);
```

## prints {"mode":"minify"}: code

```
f(()=>{s?a():b();return x});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(()=>(s?a():b(),x));
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
f(()=>(s?a():b(),x));
```

## prints {"mode":"copy"}: code

```
f(()=>{s?a():b();return x})
```
