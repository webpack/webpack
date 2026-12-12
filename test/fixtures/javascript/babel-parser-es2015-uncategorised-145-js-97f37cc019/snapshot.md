## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] [[6,7] name[7,8] ][8,9] ([9,10] )[10,11] {[12,13] }[13,14] ,[14,15] name[16,19] [[20,21] name[21,22] ][22,23] ([23,24] name[24,25] )[25,26] {[27,28] }[28,29] }[29,30] )[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: ObjectExpression[1,30]
      properties[0]: Property[2,14] computed kind="get"
        key: Identifier[7,8] name="x"
        value: FunctionExpression[9,14]
          body: BlockStatement[12,14]
      properties[1]: Property[16,29] computed kind="set"
        key: Identifier[21,22] name="x"
        value: FunctionExpression[23,29]
          params: Identifier[24,25] name="v"
          body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
({ get [x]() {}, set [x](v) {} });
```

## prints {"mode":"minify"}: code

```
({get[x](){},set[x](v){}});
```

## prints {"mode":"copy"}: code

```
({get [x]() {}, set [x](v) {}})
```
