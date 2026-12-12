## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] .[6,7] in[7,9] in[10,12] name[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ForInStatement[0,16]
    left: MemberExpression[5,9]
      object: Identifier[5,6] name="a"
      property: Identifier[7,9] name="in"
    right: Identifier[13,14] name="a"
    body: EmptyStatement[15,16]
```

## prints {"mode":"beautify"}: code

```
for (a.in in a) ;
```

## prints {"mode":"minify"}: code

```
for(a.in in a);
```

## prints {"mode":"copy"}: code

```
for (a.in in a);

```
