## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] [[5,6] num[6,7] ][7,8] ][8,9] =[10,11] num[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ArrayPattern[0,9]
        elements: RestElement[1,8]
          argument: MemberExpression[4,8] computed
            object: Identifier[4,5] name="a"
            property: Literal[6,7] value=0 raw="0"
      right: Literal[12,13] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[...a[0]] = 0;
```

## prints {"mode":"minify"}: code

```
[...a[0]]=0;
```

## prints {"mode":"copy"}: code

```
[...a[0]] = 0;

```
