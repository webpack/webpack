## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[15,16] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:unexpected-start-tag-ignored warning[7,11]:unexpected-start-tag-ignored warning[11,15]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
x
```

## prints {"mode":"minify","fragmentContext":"table"}: code

```
<tr><td>x
```

## prints {"mode":"copy"}: code

```
<tbody><tr><td>x
```
