## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,9] name[10,11] ([11,12] )[12,13] {[14,15] }[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,18]
        properties: Property[6,16] kind="get"
          key: Identifier[10,11] name="a"
          value: FunctionExpression[11,16]
            body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
x = { get a() {} };
```

## prints {"mode":"minify"}: code

```
x={get a(){}};
```

## prints {"mode":"copy"}: code

```
x = { get
a() {} }
```
