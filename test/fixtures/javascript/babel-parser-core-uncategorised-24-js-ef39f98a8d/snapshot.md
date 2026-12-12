## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] true[6,10] :[10,11] num[12,14] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,16]
        properties: Property[6,14] kind="init"
          key: Identifier[6,10] name="true"
          value: Literal[12,14] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = { true: 42 };
```

## prints {"mode":"minify"}: code

```
x={true:42};
```

## prints {"mode":"copy"}: code

```
x = { true: 42 }
```
