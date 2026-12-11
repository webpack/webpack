## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,12] :[12,13] num[14,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,18]
        properties: Property[6,16] kind="init"
          key: Identifier[6,12] name="answer"
          value: Literal[14,16] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
x = { answer: 42 };
```

## prints {"mode":"minify"}: code

```
x={answer:42};
```

## prints {"mode":"copy"}: code

```
x = { answer: 42 }
```
