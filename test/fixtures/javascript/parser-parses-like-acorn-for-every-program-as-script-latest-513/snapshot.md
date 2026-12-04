## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] ?.[6,8] name[8,9] name[10,12] name[13,14] )[14,15] {[16,17] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ForOfStatement[0,18]
    left: ChainExpression[5,9]
      expression: MemberExpression[5,9] optional
        object: Identifier[5,6] name="a"
        property: Identifier[8,9] name="b"
    right: Identifier[13,14] name="c"
    body: BlockStatement[16,18]
```

## parses: errors

```
warning[5,6]:invalid-lhs-optional-chaining
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in left-hand side (1:5)
```
