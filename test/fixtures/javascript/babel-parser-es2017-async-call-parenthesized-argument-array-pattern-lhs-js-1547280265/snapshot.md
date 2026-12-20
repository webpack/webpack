## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] )[10,11] =[12,13] [[14,15] ][15,16] ][17,18] =[19,20] [[21,22] ][22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[7,23] operator="="
        left: ArrayPattern[7,18]
          elements: AssignmentPattern[8,16]
            left: Identifier[9,10] name="a"
            right: ArrayExpression[14,16]
        right: ArrayExpression[21,23]
```

## prints {"mode":"beautify"}: code

```
async([a = []] = []);
```

## prints {"mode":"minify"}: code

```
async([a=[]]=[]);
```

## prints {"mode":"copy"}: code

```
async ([(a) = [] ] = []);

```
