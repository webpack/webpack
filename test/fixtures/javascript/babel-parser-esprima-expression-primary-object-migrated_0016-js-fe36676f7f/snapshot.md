## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] num[10,12] ([12,13] )[13,14] {[15,16] }[16,17] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,19]
        properties: Property[6,17] kind="get"
          key: Literal[10,12] value=10 raw="10"
          value: FunctionExpression[12,17]
            body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
x = { get 10() {} };
```

## prints {"mode":"minify"}: code

```
x={get 10(){}};
```

## prints {"mode":"copy"}: code

```
x = { get 10() {} }
```
