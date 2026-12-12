## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,11] *[12,13] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,21]
        properties: Property[6,19] method kind="init"
          key: Identifier[13,14] name="m"
          value: FunctionExpression[14,19] generator async
            body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
x = { async* m() {} };
```

## prints {"mode":"minify"}: code

```
x={async*m(){}};
```

## prints {"mode":"copy"}: code

```
x = { async *m() {} }
```
