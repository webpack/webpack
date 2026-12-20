## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] :[9,10] num[11,13] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,15]
        properties: Property[6,13] kind="init"
          key: Identifier[6,9] name="get"
          value: Literal[11,13] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = { get: 42 };
```

## prints {"mode":"minify"}: code

```
x={get:42};
```

## prints {"mode":"copy"}: code

```
x = { get: 42 }
```
