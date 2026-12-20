## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] regexp[5,8|6,7]=/a/ }[8,9] ,[9,10] {[10,11] ...[11,14] num[14,16]=1n }[16,17] ,[17,18] {[18,19] ...[19,22] function[22,30] ([30,31] )[31,32] {[32,33] }[33,34] }[34,35] ,[35,36] {[36,37] ...[37,40] ([40,41] )[41,42] =>[42,44] {[44,45] }[45,46] }[46,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: SequenceExpression[1,47]
      expressions[0]: ObjectExpression[1,9]
        properties: SpreadElement[2,8]
          argument: Literal[5,8] raw="/a/"
      expressions[1]: ObjectExpression[10,17]
        properties: SpreadElement[11,16]
          argument: Literal[14,16] value=1n raw="1n"
      expressions[2]: ObjectExpression[18,35]
        properties: SpreadElement[19,34]
          argument: FunctionExpression[22,34]
            body: BlockStatement[32,34]
      expressions[3]: ObjectExpression[36,47]
        properties: SpreadElement[37,46]
          argument: ArrowFunctionExpression[40,46]
            body: BlockStatement[44,46]
```

## prints {"mode":"beautify"}: code

```
({ .../a/ }), { ...1n }, { ...function () {} }, { ...() => {} };
```

## prints {"mode":"minify"}: code

```
({.../a/}),{...1n},{...function(){}},{...()=>{}};
```

## prints {"mode":"copy"}: code

```
({.../a/},{...1n},{...function(){}},{...()=>{}})
```
