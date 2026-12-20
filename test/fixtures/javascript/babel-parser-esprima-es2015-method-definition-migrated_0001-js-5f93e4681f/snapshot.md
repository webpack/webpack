## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,12] ([12,13] name[13,17] )[17,18] {[19,20] }[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,24] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,24]
        properties: Property[6,22] method kind="init"
          key: Identifier[6,12] name="method"
          value: FunctionExpression[12,22]
            params: Identifier[13,17] name="test"
            body: BlockStatement[19,22]
```

## prints {"mode":"beautify"}: code

```
x = { method(test) {} };
```

## prints {"mode":"minify"}: code

```
x={method(test){}};
```

## prints {"mode":"copy"}: code

```
x = { method(test) { } }

```
