## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] }[20,21] )[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: FunctionExpression[1,21]
      body: BlockStatement[11,21]
        body: ReturnStatement[13,19]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(){return});
```

## prints {"mode":"copy"}: code

```
(function(){ return })

```
