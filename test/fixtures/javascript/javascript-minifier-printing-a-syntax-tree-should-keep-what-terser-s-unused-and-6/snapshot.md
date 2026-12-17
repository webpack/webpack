## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] function[3,11] ([11,12] )[12,13] {[13,14] return[14,20] num[21,22] }[22,23] )[23,24] ([24,25] )[25,26] )[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: CallExpression[0,27]
      callee: Identifier[0,1] name="h"
      arguments: CallExpression[2,26]
        callee: FunctionExpression[3,23]
          body: BlockStatement[13,23]
            body: ReturnStatement[14,22]
              argument: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
h(
  function () {
    return 1;
  }()
);
```

## prints {"mode":"minify"}: code

```
h(function(){return 1}());
```

## prints {"mode":"minify","compress":{"inline":0},"mangle":false}: code

```
h(function(){return 1}());
```

## prints {"mode":"copy"}: code

```
h((function(){return 1})())
```
