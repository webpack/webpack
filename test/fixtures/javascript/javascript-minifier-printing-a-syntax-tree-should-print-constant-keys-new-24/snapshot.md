## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,8] ([8,9] num[9,10] )[10,11] ;[11,12] name[12,14] ([14,15] num[15,16] )[16,17] }[17,18] )[18,19] ([19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,21]
      callee: ArrowFunctionExpression[1,18]
        body: BlockStatement[5,18]
          body[0]: ExpressionStatement[6,12]
            expression: CallExpression[6,11]
              callee: Identifier[6,8] name="it"
              arguments: Literal[9,10] value=1 raw="1"
          body[1]: ExpressionStatement[12,17]
            expression: CallExpression[12,17]
              callee: Identifier[12,14] name="it"
              arguments: Literal[15,16] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    it(1);
    it(2);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{it(1);it(2)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
it(1),it(2);
```

## prints {"mode":"copy"}: code

```
(()=>{it(1);it(2)})()
```
