## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] .[10,11] name[11,12] )[12,13] =[14,15] [[16,17] ][17,18] ][18,19] =[20,21] [[22,23] ][23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: CallExpression[0,25]
      callee: Identifier[0,5] name="async"
      arguments: AssignmentExpression[7,24] operator="="
        left: ArrayPattern[7,19]
          elements: AssignmentPattern[8,18]
            left: MemberExpression[9,12]
              object: Identifier[9,10] name="a"
              property: Identifier[11,12] name="b"
            right: ArrayExpression[16,18]
        right: ArrayExpression[22,24]
```

## prints {"mode":"beautify"}: code

```
async([a.b = []] = []);
```

## prints {"mode":"minify"}: code

```
async([a.b=[]]=[]);
```

## prints {"mode":"copy"}: code

```
async ([(a.b) = []] = []);

```
