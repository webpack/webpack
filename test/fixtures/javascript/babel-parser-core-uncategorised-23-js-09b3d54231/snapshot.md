## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] if[6,8] :[8,9] num[10,12] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,14]
        properties: Property[6,12] kind="init"
          key: Identifier[6,8] name="if"
          value: Literal[10,12] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = { if: 42 };
```

## prints {"mode":"minify"}: code

```
x={if:42};
```

## prints {"mode":"copy"}: code

```
x = { if: 42 }
```
