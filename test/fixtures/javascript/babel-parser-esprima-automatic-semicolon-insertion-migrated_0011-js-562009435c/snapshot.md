## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] comment[20,30|22,30|20,22]// name[31,32] ;[32,33] }[34,35] )[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: FunctionExpression[1,35]
      body: BlockStatement[11,35]
        body[0]: ReturnStatement[13,19]
        body[1]: ExpressionStatement[31,33]
          expression: Identifier[31,32] name="x"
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
(function(){ return // Comment
x; })

```
