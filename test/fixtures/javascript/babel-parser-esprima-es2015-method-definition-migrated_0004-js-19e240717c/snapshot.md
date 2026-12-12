## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] ([9,10] )[10,11] {[12,13] }[14,15] }[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] method kind="init"
          key: Identifier[6,9] name="set"
          value: FunctionExpression[9,15]
            body: BlockStatement[12,15]
```

## prints {"mode":"beautify"}: code

```
x = { set() {} };
```

## prints {"mode":"minify"}: code

```
x={set(){}};
```

## prints {"mode":"copy"}: code

```
x = { set() { } }

```
