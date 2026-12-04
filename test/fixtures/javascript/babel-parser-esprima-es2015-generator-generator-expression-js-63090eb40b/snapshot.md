## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] )[11,12] {[13,14] }[14,15] )[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: FunctionExpression[1,15] generator
      body: BlockStatement[13,15]
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
(function*(){});
```
