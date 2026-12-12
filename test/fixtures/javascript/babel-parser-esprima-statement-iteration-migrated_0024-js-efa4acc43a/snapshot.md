## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] [[6,7] name[7,8] in[9,11] name[12,13] ][13,14] in[15,17] name[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ForInStatement[0,21]
    left: MemberExpression[5,14] computed
      object: Identifier[5,6] name="a"
      property: BinaryExpression[7,13] operator="in"
        left: Identifier[7,8] name="b"
        right: Identifier[12,13] name="c"
    right: Identifier[18,19] name="d"
    body: EmptyStatement[20,21]
```

## prints {"mode":"beautify"}: code

```
for (a[b in c] in d) ;
```

## prints {"mode":"minify"}: code

```
for(a[b in c]in d);
```

## prints {"mode":"copy"}: code

```
for (a[b in c] in d);

```
