## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] ([6,7] name[7,8] in[9,11] name[12,13] )[13,14] [[14,15] num[15,16] ][16,17] in[18,20] name[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForInStatement[0,24]
    left: MemberExpression[5,17] computed
      object: CallExpression[5,14]
        callee: Identifier[5,6] name="a"
        arguments: BinaryExpression[7,13] operator="in"
          left: Identifier[7,8] name="b"
          right: Identifier[12,13] name="c"
      property: Literal[15,16] value=0 raw="0"
    right: Identifier[21,22] name="d"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for (a(b in c)[0] in d) ;
```

## prints {"mode":"minify"}: code

```
for(a(b in c)[0]in d);
```

## prints {"mode":"copy"}: code

```
for (a(b in c)[0] in d);

```
