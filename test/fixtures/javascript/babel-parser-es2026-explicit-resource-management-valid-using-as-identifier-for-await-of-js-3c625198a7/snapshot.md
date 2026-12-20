## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] name[11,16] name[17,19] name[20,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForOfStatement[0,24] await
    left: Identifier[11,16] name="using"
    right: Identifier[20,22] name="of"
    body: EmptyStatement[23,24]
```

## prints {"mode":"beautify"}: code

```
for await (using of of) ;
```

## prints {"mode":"minify"}: code

```
for await(using of of);
```

## prints {"mode":"copy"}: code

```
for await (using of of);

```
