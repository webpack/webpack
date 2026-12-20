## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] }[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,6] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,6]
```

## prints {"mode":"beautify"}: code

```
x = {};
```

## prints {"mode":"minify"}: code

```
x={};
```

## prints {"mode":"copy"}: code

```
x = {}
```
