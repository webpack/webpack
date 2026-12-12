## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] name[5,6] ,[6,7] ][7,8] .[8,9] name[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,10]
        object: ArrayExpression[4,8]
          elements: Identifier[5,6] name="a"
        property: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
x = [a].b;
```

## prints {"mode":"minify"}: code

```
x=[a].b;
```

## prints {"mode":"copy"}: code

```
x = [a,].b;
```
