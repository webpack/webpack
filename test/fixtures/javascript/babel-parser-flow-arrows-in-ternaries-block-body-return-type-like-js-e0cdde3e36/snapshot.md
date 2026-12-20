## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] name[5,6] )[6,7] :[8,9] name[10,11] =>[12,14] {[15,16] }[16,17] ;[17,18] comment[19,39|21,39|19,21]// end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ConditionalExpression[0,17]
      test: Identifier[0,1] name="a"
      consequent: Identifier[5,6] name="b"
      alternate: ArrowFunctionExpression[10,17]
        params: Identifier[10,11] name="c"
        body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
a ? b : (c) => {};
```

## prints {"mode":"minify"}: code

```
a?b:c=>{};
```

## prints {"mode":"copy"}: code

```
a ? (b) : c => {}; // a ? b : (c => {})

```
