## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] =[6,7] [[8,9] ][9,10] ][11,12] =[13,14] [[15,16] ][16,17] )[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[1,17] operator="="
      left: ArrayPattern[1,12]
        elements: AssignmentPattern[2,10]
          left: Identifier[3,4] name="a"
          right: ArrayExpression[8,10]
      right: ArrayExpression[15,17]
```

## prints {"mode":"beautify"}: code

```
[a = []] = [];
```

## prints {"mode":"minify"}: code

```
[a=[]]=[];
```

## prints {"mode":"copy"}: code

```
([(a) = [] ] = []);

```
