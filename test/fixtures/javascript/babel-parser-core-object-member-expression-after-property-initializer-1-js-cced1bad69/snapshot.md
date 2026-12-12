## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[4,5] num[6,8] ,[8,9] name[10,11] :[11,12] name[13,17] .[17,18] name[18,19] }[19,20] =[21,22] {[23,24] }[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: AssignmentExpression[1,25] operator="="
      left: ObjectPattern[1,20]
        properties[0]: Property[2,8] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: AssignmentPattern[2,8]
            left: Identifier[2,3] name="a"
            right: Literal[6,8] value=42 raw="42"
        properties[1]: Property[10,19] kind="init"
          key: Identifier[10,11] name="b"
          value: MemberExpression[13,19]
            object: Identifier[13,17] name="test"
            property: Identifier[18,19] name="d"
      right: ObjectExpression[23,25]
```

## prints {"mode":"beautify"}: code

```
({ a = 42, b: test.d } = {});
```

## prints {"mode":"minify"}: code

```
({a=42,b:test.d}={});
```

## prints {"mode":"copy"}: code

```
({a = 42, b: test.d} = {})
```
