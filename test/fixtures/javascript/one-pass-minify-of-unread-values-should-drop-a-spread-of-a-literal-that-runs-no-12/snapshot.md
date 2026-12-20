## tokenizes: tokens

```
[[0,1] num[1,2] ,[2,3] ...[3,6] [[6,7] function[7,15] ([15,16] )[16,17] {[17,18] }[18,19] ][19,20] ,[20,21] name[21,22] ][22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ArrayExpression[0,23]
      elements[0]: Literal[1,2] value=4 raw="4"
      elements[1]: SpreadElement[3,20]
        argument: ArrayExpression[6,20]
          elements: FunctionExpression[7,19]
            body: BlockStatement[17,19]
      elements[2]: Identifier[21,22] name="a"
```

## prints {"mode":"beautify"}: code

```
[4, ...[function () {}], a];
```

## prints {"mode":"minify"}: code

```
[4,...[function(){}],a];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a;
```

## prints {"mode":"copy"}: code

```
[4,...[function(){}],a]
```
