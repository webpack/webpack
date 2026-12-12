## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,12] ([12,13] )[13,14] {[15,16] }[17,18] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,20]
        properties: Property[6,18] method kind="init"
          key: Identifier[6,12] name="method"
          value: FunctionExpression[12,18]
            body: BlockStatement[15,18]
```

## prints {"mode":"beautify"}: code

```
x = { method() {} };
```

## prints {"mode":"minify"}: code

```
x={method(){}};
```

## prints {"mode":"copy"}: code

```
x = { method() { } }

```
