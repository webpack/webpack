## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] {[10,11] }[11,12] )[12,13] {[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ForOfStatement[0,16]
    left: Identifier[5,6] name="x"
    right: ObjectExpression[10,12]
    body: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
for (x of {}) {}
```

## prints {"mode":"minify"}: code

```
for(x of{}){}
```

## prints {"mode":"copy"}: code

```
for (x of
{}) {}
```
