## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] name[6,7] ?.[7,9] name[9,10] )[10,11] name[12,14] name[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ForOfStatement[0,18]
    left: ChainExpression[6,10]
      expression: MemberExpression[6,10] optional
        object: Identifier[6,7] name="a"
        property: Identifier[9,10] name="b"
    right: Identifier[15,16] name="c"
    body: EmptyStatement[17,18]
```

## parses: errors

```
warning[6,7]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:6)
```
