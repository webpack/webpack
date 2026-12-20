## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] false[6,11] :[11,12] num[13,15] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] kind="init"
          key: Identifier[6,11] name="false"
          value: Literal[13,15] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = { false: 42 };
```

## prints {"mode":"minify"}: code

```
x={false:42};
```

## prints {"mode":"copy"}: code

```
x = { false: 42 }
```
