## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] {[5,6] }[6,7] ,[7,8] ...[8,11] [[11,12] ][12,13] ,[13,14] ...[14,17] string[17,20|18,19]="s" ,[20,21] ...[21,24] null[24,28] ,[28,29] ...[29,32] num[32,33] ,[33,34] ...[34,37] {[37,38] name[38,41] name[42,43] ([43,44] name[44,45] )[45,46] {[46,47] }[47,48] }[48,49] }[49,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: ObjectExpression[1,50]
      properties[0]: SpreadElement[2,7]
        argument: ObjectExpression[5,7]
      properties[1]: SpreadElement[8,13]
        argument: ArrayExpression[11,13]
      properties[2]: SpreadElement[14,20]
        argument: Literal[17,20] value="s" raw="'s'"
      properties[3]: SpreadElement[21,28]
        argument: Literal[24,28] raw="null"
      properties[4]: SpreadElement[29,33]
        argument: Literal[32,33] value=1 raw="1"
      properties[5]: SpreadElement[34,49]
        argument: ObjectExpression[37,49]
          properties: Property[38,48] kind="set"
            key: Identifier[42,43] name="a"
            value: FunctionExpression[43,48]
              params: Identifier[44,45] name="v"
              body: BlockStatement[46,48]
```

## prints {"mode":"beautify"}: code

```
({ ...{}, ...[], ..."s", ...null, ...1, ...{ set a(v) {} } });
```

## prints {"mode":"minify"}: code

```
({...{},...[],..."s",...null,...1,...{set a(v){}}});
```

## prints {"mode":"copy"}: code

```
({...{},...[],...'s',...null,...1,...{set a(v){}}})
```
