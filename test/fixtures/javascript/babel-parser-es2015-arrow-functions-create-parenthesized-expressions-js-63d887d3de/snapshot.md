## tokenizes: tokens

```
([0,1] name[1,4] )[4,5] =>[6,8] {[9,10] }[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ArrowFunctionExpression[0,11]
      params: Identifier[1,4] name="foo"
      body: BlockStatement[9,11]
```

## prints {"mode":"beautify"}: code

```
(foo) => {};
```

## prints {"mode":"minify"}: code

```
foo=>{};
```

## prints {"mode":"copy"}: code

```
(foo) => {}

```
