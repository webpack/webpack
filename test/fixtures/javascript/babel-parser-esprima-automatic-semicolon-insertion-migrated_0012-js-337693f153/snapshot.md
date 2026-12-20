## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] comment[19,42|21,40|19,21]/* name[42,43] ;[43,44] }[45,46] )[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,47]
    expression: FunctionExpression[1,46]
      body: BlockStatement[11,46]
        body[0]: ReturnStatement[13,19]
        body[1]: ExpressionStatement[42,44]
          expression: Identifier[42,43] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return;
    x;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(){return;x});
```

## prints {"mode":"copy"}: code

```
(function(){ return/* Multiline
Comment */x; })

```
