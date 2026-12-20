## tokenizes: tokens

```
name[0,1] =>[2,4] {[5,6] }[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ArrowFunctionExpression[0,7]
      params: Identifier[0,1] name="a"
      body: BlockStatement[5,7]
```

## prints {"mode":"beautify"}: code

```
(a) => {};
```

## prints {"mode":"minify"}: code

```
a=>{};
```

## prints {"mode":"copy"}: code

```
a => {}

```
