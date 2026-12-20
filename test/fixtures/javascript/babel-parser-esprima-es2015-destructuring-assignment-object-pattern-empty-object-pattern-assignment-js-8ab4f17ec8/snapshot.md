## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] =[4,5] num[6,7] )[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[1,7] operator="="
      left: ObjectPattern[1,3]
      right: Literal[6,7] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({} = 0);
```

## prints {"mode":"minify"}: code

```
({}=0);
```

## prints {"mode":"copy"}: code

```
({} = 0);

```
