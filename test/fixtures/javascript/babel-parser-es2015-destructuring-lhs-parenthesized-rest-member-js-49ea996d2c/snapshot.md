## tokenizes: tokens

```
[[0,1] ...[1,4] ([4,5] name[5,6] .[6,7] name[7,8] )[8,9] ][9,10] =[11,12] [[13,14] ][14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: ArrayPattern[0,10]
        elements: RestElement[1,9]
          argument: MemberExpression[5,8]
            object: Identifier[5,6] name="a"
            property: Identifier[7,8] name="b"
      right: ArrayExpression[13,15]
```

## prints {"mode":"beautify"}: code

```
[...a.b] = [];
```

## prints {"mode":"minify"}: code

```
[...a.b]=[];
```

## prints {"mode":"copy"}: code

```
[...(a.b)] = [];

```
