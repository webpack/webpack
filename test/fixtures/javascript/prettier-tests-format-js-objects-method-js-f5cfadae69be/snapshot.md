## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] }[11,12] }[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,14]
        properties: Property[6,12] method kind="init"
          key: Identifier[6,7] name="f"
          value: FunctionExpression[7,12]
            body: BlockStatement[10,12]
```

## prints {"mode":"beautify"}: code

```
a = { f() {} };
```

## prints {"mode":"minify"}: code

```
a={f(){}};
```

## prints {"mode":"copy"}: code

```
a = { f() {} }

```
