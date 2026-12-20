## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] }[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,7]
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
x = { }
```
