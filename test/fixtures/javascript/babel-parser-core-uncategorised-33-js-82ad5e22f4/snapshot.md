## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] false[10,15] ([15,16] )[16,17] {[18,19] }[19,20] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,22]
        properties: Property[6,20] kind="get"
          key: Identifier[10,15] name="false"
          value: FunctionExpression[15,20]
            body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
x = { get false() {} };
```

## prints {"mode":"minify"}: code

```
x={get false(){}};
```

## prints {"mode":"copy"}: code

```
x = { get false() {} }
```
