## tokenizes: tokens

```
[[0,1] ...[1,4] [[4,5] name[5,6] ++/--[6,8] ][8,9] ][9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ArrayExpression[0,10]
      elements: SpreadElement[1,9]
        argument: ArrayExpression[4,9]
          elements: UpdateExpression[5,8] operator="++"
            argument: Identifier[5,6] name="i"
```

## prints {"mode":"beautify"}: code

```
[ ...[ i++ ] ];
```

## prints {"mode":"minify"}: code

```
[...[i++]];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
i++;
```
