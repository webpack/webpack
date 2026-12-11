## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,10] ([10,11] name[11,12] )[12,13] }[13,14] )[14,15] ([15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,17]
      callee: ArrowFunctionExpression[1,14]
        body: BlockStatement[5,14]
          body: ExpressionStatement[6,13]
            expression: CallExpression[6,13]
              callee: Identifier[6,10] name="eval"
              arguments: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    eval(x);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{eval(x)})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
(()=>{eval(x)})();
```

## prints {"mode":"copy"}: code

```
(()=>{eval(x)})()
```
