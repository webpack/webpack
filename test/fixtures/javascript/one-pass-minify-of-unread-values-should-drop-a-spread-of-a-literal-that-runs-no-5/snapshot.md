## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[13,14] ([14,15] ...[15,18] [[18,19] num[19,20] ][20,21] ,[21,22] ...[22,25] string[25,28|26,27]="s" )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[13,29]
    expression: CallExpression[13,29]
      callee: Identifier[13,14] name="f"
      arguments[0]: SpreadElement[15,21]
        argument: ArrayExpression[18,21]
          elements: Literal[19,20] value=1 raw="1"
      arguments[1]: SpreadElement[22,28]
        argument: Literal[25,28] value="s" raw="\"s\""
```

## prints {"mode":"beautify"}: code

```
f(...[1], ..."s");
```

## prints {"mode":"minify"}: code

```
f(...[1],..."s");
```

## prints {"mode":"copy"}: code

```
/*#__PURE__*/f(...[1],..."s")
```
