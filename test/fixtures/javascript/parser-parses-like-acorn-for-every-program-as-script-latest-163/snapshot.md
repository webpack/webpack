## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] ...[6,9] name[9,10] ,[10,11] }[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,13]
        properties: SpreadElement[6,10]
          argument: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
x = { ...a };
```

## prints {"mode":"minify"}: code

```
x={...a};
```

## prints {"mode":"copy"}: code

```
x = { ...a, };
```
