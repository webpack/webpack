## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] true[10,14] ([14,15] )[15,16] {[17,18] }[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,21]
        properties: Property[6,19] kind="get"
          key: Identifier[10,14] name="true"
          value: FunctionExpression[14,19]
            body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
x = { get true() {} };
```

## prints {"mode":"minify"}: code

```
x={get true(){}};
```

## prints {"mode":"copy"}: code

```
x = { get true() {} }
```
