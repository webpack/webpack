## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[6,8] name[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[4,9]
        expression: MemberExpression[4,9] optional
          object: Identifier[4,5] name="a"
          property: Identifier[8,9] name="b"
```

## prints {"mode":"beautify"}: code

```
x = a?.b;
```

## prints {"mode":"minify"}: code

```
x=a?.b;
```

## prints {"mode":"copy"}: code

```
x = a
?.b
```
