## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[4,5] num[6,8] ,[8,9] name[10,11] :[11,12] {[13,14] }[14,15] .[15,16] name[16,17] }[17,18] =[19,20] {[21,22] }[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: AssignmentExpression[1,23] operator="="
      left: ObjectPattern[1,18]
        properties[0]: Property[2,8] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: AssignmentPattern[2,8]
            left: Identifier[2,3] name="a"
            right: Literal[6,8] value=42 raw="42"
        properties[1]: Property[10,17] kind="init"
          key: Identifier[10,11] name="b"
          value: MemberExpression[13,17]
            object: ObjectExpression[13,15]
            property: Identifier[16,17] name="d"
      right: ObjectExpression[21,23]
```

## prints {"mode":"beautify"}: code

```
({ a = 42, b: {}.d } = {});
```

## prints {"mode":"minify"}: code

```
({a=42,b:{}.d}={});
```

## prints {"mode":"copy"}: code

```
({a = 42, b: {}.d} = {})
```
