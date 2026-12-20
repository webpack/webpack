## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] ;[19,20] }[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: FunctionExpression[1,22]
      body: BlockStatement[11,22]
        body: ReturnStatement[13,20]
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
(function(){ return; })

```
