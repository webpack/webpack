## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] =>[14,16] num[17,18] ;[18,19] ;[19,20] )[20,21] break[22,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ForStatement[0,28]
    init: ArrowFunctionExpression[5,18] expression async
      params: Identifier[11,13] name="of"
      body: Literal[17,18] value=1 raw="1"
    body: BreakStatement[22,28]
```

## prints {"mode":"beautify"}: code

```
for (async (of) => 1; ;) break;
```

## prints {"mode":"minify"}: code

```
for(async of=>1;;)break;
```

## prints {"mode":"copy"}: code

```
for (async of => 1;;) break;
```
