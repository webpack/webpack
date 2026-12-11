## tokenizes: tokens

```
name[0,5] :[5,6] for[7,10] ([11,12] ;[12,13] ;[13,14] )[14,15] break[16,21] name[22,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: LabeledStatement[0,27]
    label: Identifier[0,5] name="start"
    body: ForStatement[7,27]
      body: BreakStatement[16,27]
        label: Identifier[22,27] name="start"
```

## prints {"mode":"beautify"}: code

```
start: for (;;) break start;
```

## prints {"mode":"minify"}: code

```
start:for(;;)break start;
```

## prints {"mode":"copy"}: code

```
start: for (;;) break start

```
