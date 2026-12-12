## tokenizes: tokens

```
try[0,3] comment[4,25|6,23|4,6]/* {[26,27] ;[27,28] }[28,29] finally[30,37] {[38,39] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: TryStatement[0,40]
    block: BlockStatement[26,29]
      body: EmptyStatement[27,28]
    finalizer: BlockStatement[38,40]
```

## prints {"mode":"beautify"}: code

```
try {} finally {}
```

## prints {"mode":"minify"}: code

```
try{}finally{}
```

## prints {"mode":"copy"}: code

```
try
/* missing comment */
{;}
finally {}

```
