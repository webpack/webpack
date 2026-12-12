## tokenizes: tokens

```
name[0,6] .[6,7] name[7,11] ([11,12] {[12,13] }[13,14] )[14,15] ,[15,16] name[16,22] .[22,23] name[23,27] ([27,28] string[28,31|29,30]="s" )[31,32] ,[32,33] name[33,39] .[39,40] name[40,46] ([46,47] [[47,48] num[48,49] ,[49,50] num[50,51] ][51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: SequenceExpression[0,53]
      expressions[0]: CallExpression[0,15]
        callee: MemberExpression[0,11]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,11] name="keys"
        arguments: ObjectExpression[12,14]
      expressions[1]: CallExpression[16,32]
        callee: MemberExpression[16,27]
          object: Identifier[16,22] name="Object"
          property: Identifier[23,27] name="keys"
        arguments: Literal[28,31] value="s" raw="\"s\""
      expressions[2]: CallExpression[33,53]
        callee: MemberExpression[33,46]
          object: Identifier[33,39] name="Object"
          property: Identifier[40,46] name="values"
        arguments: ArrayExpression[47,52]
          elements[0]: Literal[48,49] value=1 raw="1"
          elements[1]: Literal[50,51] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Object.keys({}), Object.keys("s"), Object.values([1, 2]);
```

## prints {"mode":"minify"}: code

```
Object.keys({}),Object.keys("s"),Object.values([1,2]);
```

## prints {"mode":"copy"}: code

```
Object.keys({}),Object.keys("s"),Object.values([1,2])
```
