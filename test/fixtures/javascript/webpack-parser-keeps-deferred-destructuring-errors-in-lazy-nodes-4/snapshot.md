## tokenizes: tokens

```
([0,1] [[1,2] ...[2,5] name[5,10] ,[10,11] ][11,12] .[12,13] name[13,19] =[20,21] num[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: AssignmentExpression[1,23] operator="="
      left: MemberExpression[1,19]
        object: ArrayExpression[1,12]
          elements: SpreadElement[2,10]
            argument: Identifier[5,10] name="items"
        property: Identifier[13,19] name="length"
      right: Literal[22,23] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[...items].length = 0;
```

## prints {"mode":"minify"}: code

```
[...items].length=0;
```

## prints {"mode":"copy"}: code

```
([...items,].length = 0);
```
