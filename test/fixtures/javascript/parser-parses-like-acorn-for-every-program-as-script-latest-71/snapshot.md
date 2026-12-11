## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] for[14,17] name[18,23] ([24,25] name[25,26] name[27,29] name[30,31] )[31,32] {[33,34] }[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: ArrowFunctionExpression[0,37] async
      body: BlockStatement[12,37]
        body: ForOfStatement[14,35] await
          left: Identifier[25,26] name="x"
          right: Identifier[30,31] name="y"
          body: BlockStatement[33,35]
```

## prints {"mode":"beautify"}: code

```
async () => {
  for await (x of y) {}
};
```

## prints {"mode":"minify"}: code

```
async()=>{for await(x of y){}};
```

## prints {"mode":"copy"}: code

```
async () => { for await (x of y) {} }
```
