## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[12,13] var[14,17] name[18,23] ;[23,24] name[25,30] =[31,32] num[33,35] }[36,37] )[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: FunctionExpression[1,37]
      body: BlockStatement[12,37]
        body[0]: VariableDeclaration[14,24] kind="var"
          declarations: VariableDeclarator[18,23]
            id: Identifier[18,23] name="async"
        body[1]: ExpressionStatement[25,35]
          expression: AssignmentExpression[25,35] operator="="
            left: Identifier[25,30] name="async"
            right: Literal[33,35] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var async;
    async = 10;
  }
);
```

## prints {"mode":"minify"}: code

```
(function(){var async;async=10});
```

## prints {"mode":"copy"}: code

```
(function() { var async; async = 10 })
```
