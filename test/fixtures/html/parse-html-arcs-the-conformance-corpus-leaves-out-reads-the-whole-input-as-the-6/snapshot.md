## tokenizes: tokens

```
close[0,8|2,7] open[8,11|9,10] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[8,11] name="b" name[9,10] content[11,11] startTag[8,11]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-end-tag warning[0,8]:unexpected-end-tag-before-html warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b></b>
```

## parses {"options":{"fragmentContext":"svg title"}}: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes: Element[8,11] name="b" name[9,10] content[11,11] startTag[8,11]
```

## parses {"options":{"fragmentContext":"svg title"}}: errors

```
warning[0,8]:unexpected-end-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
</title><b>
```
