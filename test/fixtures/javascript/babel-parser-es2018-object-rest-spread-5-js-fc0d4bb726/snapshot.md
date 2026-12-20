## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[5,6] ,[6,7] ...[8,11] name[11,12] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="z"
      right: ObjectExpression[4,13]
        properties[0]: Property[5,6] shorthand kind="init"
          key: Identifier[5,6] name="x"
          value: Identifier[5,6] name="x"
        properties[1]: SpreadElement[8,12]
          argument: Identifier[11,12] name="y"
```

## prints {"mode":"beautify"}: code

```
z = { x: x, ...y };
```

## prints {"mode":"minify"}: code

```
z={x:x,...y};
```

## prints {"mode":"copy"}: code

```
z = {x, ...y}
```
