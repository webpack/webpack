## tokenizes: tokens

```
name[0,5] :[5,6] num[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="script"
  body: LabeledStatement[0,8]
    label: Identifier[0,5] name="await"
    body: ExpressionStatement[7,8]
      expression: Literal[7,8] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:5)
```
