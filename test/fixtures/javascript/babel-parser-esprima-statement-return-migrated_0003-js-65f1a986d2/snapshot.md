## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] return[13,19] name[20,21] *[22,23] name[24,25] }[26,27] )[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: FunctionExpression[1,27]
      body: BlockStatement[11,27]
        body: ReturnStatement[13,25]
          argument: BinaryExpression[20,25] operator="*"
            left: Identifier[20,21] name="x"
            right: Identifier[24,25] name="y"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return x * y;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(){return x*y});
```

## prints {"mode":"copy"}: code

```
(function(){ return x * y })

```
