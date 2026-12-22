## tokenizes: tokens

```
error[30,30]:eof-in-tag attr[6,7|9,30|8,9]" close[0,30|2,5] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[30,30]:eof-in-tag warning[30,30]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
</div x="><meta charset=utf-8>
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
