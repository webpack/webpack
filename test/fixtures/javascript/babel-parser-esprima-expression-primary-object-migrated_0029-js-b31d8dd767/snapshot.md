## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] )[9,10] {[11,12] }[13,14] ,[14,15] name[16,17] :[17,18] num[19,21] }[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ObjectExpression[1,23]
      properties[0]: Property[3,14] kind="get"
        key: Identifier[7,8] name="i"
        value: FunctionExpression[8,14]
          body: BlockStatement[11,14]
      properties[1]: Property[16,21] kind="init"
        key: Identifier[16,17] name="i"
        value: Literal[19,21] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
({ get i() {}, i: 42 });
```

## prints {"mode":"minify"}: code

```
({get i(){},i:42});
```

## prints {"mode":"copy"}: code

```
({ get i() { }, i: 42 })
```
