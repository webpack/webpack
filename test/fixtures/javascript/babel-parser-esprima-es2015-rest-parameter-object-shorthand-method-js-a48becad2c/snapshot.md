## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,12] ([12,13] ...[13,16] name[16,20] )[20,21] {[22,23] }[24,25] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,27] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,27]
        properties: Property[6,25] method kind="init"
          key: Identifier[6,12] name="method"
          value: FunctionExpression[12,25]
            params: RestElement[13,20]
              argument: Identifier[16,20] name="test"
            body: BlockStatement[22,25]
```

## prints {"mode":"beautify"}: code

```
x = { method(...test) {} };
```

## prints {"mode":"minify"}: code

```
x={method(...test){}};
```

## prints {"mode":"copy"}: code

```
x = { method(...test) { } }

```
