## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[8,9] :[9,10] num[11,13] ,[13,14] comment[17,23|19,23|17,19]// }[24,25] comment[27,33|29,33|27,29]// name[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="A"
      right: ObjectExpression[4,25]
        properties: Property[8,13] kind="init"
          key: Identifier[8,9] name="a"
          value: Literal[11,13] value=42 raw="42"
  body[1]: ExpressionStatement[34,35]
    expression: Identifier[34,35] name="B"
```

## prints {"mode":"beautify"}: code

```
A = {
  a: 42,
};
B;
```

## prints {"mode":"minify"}: code

```
A={a:42};B;
```

## prints {"mode":"copy"}: code

```
A = {
  a: 42,
  // One
}

// Two
B

```
