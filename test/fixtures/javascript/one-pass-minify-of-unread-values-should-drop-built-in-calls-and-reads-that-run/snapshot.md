## tokenizes: tokens

```
name[0,6] ([6,7] )[7,8] ,[8,9] new[9,12] name[13,19] ,[19,20] new[20,23] name[24,30] ([30,31] {[31,32] }[32,33] )[33,34] ,[34,35] new[35,38] name[39,45] ([45,46] ...[46,49] [[49,50] num[50,51] ][51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: SequenceExpression[0,53]
      expressions[0]: CallExpression[0,8]
        callee: Identifier[0,6] name="Object"
      expressions[1]: NewExpression[9,19]
        callee: Identifier[13,19] name="Object"
      expressions[2]: NewExpression[20,34]
        callee: Identifier[24,30] name="Object"
        arguments: ObjectExpression[31,33]
      expressions[3]: NewExpression[35,53]
        callee: Identifier[39,45] name="Object"
        arguments: SpreadElement[46,52]
          argument: ArrayExpression[49,52]
            elements: Literal[50,51] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object(), new Object(), new Object({}), new Object(...[1]);
```

## prints {"mode":"minify"}: code

```
Object(),new Object,new Object({}),new Object(...[1]);
```

## prints {"mode":"copy"}: code

```
Object(),new Object,new Object({}),new Object(...[1])
```
