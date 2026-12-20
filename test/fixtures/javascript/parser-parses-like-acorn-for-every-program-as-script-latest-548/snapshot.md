## tokenizes: tokens

```
name[0,1] :[1,2] {[3,4] break[5,10] name[11,12] ;[12,13] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: LabeledStatement[0,15]
    label: Identifier[0,1] name="a"
    body: BlockStatement[3,15]
      body: BreakStatement[5,13]
        label: Identifier[11,12] name="a"
```

## prints {"mode":"beautify"}: code

```
a: {
  break a;
}
```

## prints {"mode":"minify"}: code

```
a:{break a}
```

## prints {"mode":"copy"}: code

```
a: { break a; }
```
