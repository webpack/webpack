## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] =>[14,16] {[17,18] }[18,19] ;[19,20] ;[20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ForStatement[0,23]
    init: ArrowFunctionExpression[5,19] async
      params: Identifier[11,13] name="of"
      body: BlockStatement[17,19]
    body: EmptyStatement[22,23]
```

## prints {"mode":"beautify"}: code

```
for (async (of) => {}; ;) ;
```

## prints {"mode":"minify"}: code

```
for(async of=>{};;);
```

## prints {"mode":"copy"}: code

```
for (async of => {};;);

```
