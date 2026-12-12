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
          key: Identifier[6,9] name="set"
          value: Literal[11,13] value=43 raw="43"
```

## prints {"mode":"beautify"}: code

```
x = { set: 43 };
```

## prints {"mode":"minify"}: code

```
x={set:43};
```

## prints {"mode":"copy"}: code

```
x = { set: 43 }
```
