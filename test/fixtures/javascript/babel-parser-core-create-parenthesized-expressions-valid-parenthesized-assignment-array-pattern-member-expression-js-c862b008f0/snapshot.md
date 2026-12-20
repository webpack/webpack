## tokenizes: tokens

```
[[0,1] ([1,2] name[2,3] .[3,4] name[4,5] )[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: MemberExpression[2,5]
          object: Identifier[2,3] name="a"
          property: Identifier[4,5] name="x"
      right: Identifier[10,11] name="t"
```

## prints {"mode":"beautify"}: code

```
[a.x] = t;
```

## prints {"mode":"minify"}: code

```
[a.x]=t;
```

## prints {"mode":"copy"}: code

```
[(a.x)] = t;
```
