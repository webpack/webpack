## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] name[20,21] ;[21,22] }[23,24] )[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: FunctionExpression[1,24]
      body: BlockStatement[11,24]
        body[0]: ReturnStatement[13,19]
        body[1]: ExpressionStatement[20,22]
          expression: Identifier[20,21] name="x"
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
(function(){ return
x; })

```
