## tokenizes: tokens

```
([0,1] ...[1,4] name[4,5] )[5,6] =>[7,9] {[10,11] }[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ArrowFunctionExpression[0,12]
      params: RestElement[1,5]
        argument: Identifier[4,5] name="a"
      body: BlockStatement[10,12]
```

## prints {"mode":"beautify"}: code

```
(...a) => {};
```

## prints {"mode":"minify"}: code

```
(...a)=>{};
```

## prints {"mode":"copy"}: code

```
(...a) => {}
```
