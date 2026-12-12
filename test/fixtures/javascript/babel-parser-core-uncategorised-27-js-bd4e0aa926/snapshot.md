## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] string[6,14|7,13]="answer" :[14,15] num[16,18] }[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,20]
        properties: Property[6,18] kind="init"
          key: Literal[6,14] value="answer" raw="\"answer\""
          value: Literal[16,18] value=42 raw="42"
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
x = { "answer": 42 }
```
