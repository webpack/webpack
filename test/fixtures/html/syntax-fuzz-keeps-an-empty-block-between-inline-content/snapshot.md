## tokenizes: tokens

```
text[0,1] open[1,8|2,7] close[8,16|10,15] warning[17,17]:eof-before-tag-name text[16,17] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,16] name="aside" name[2,7] content[8,8] startTag[1,8] endTag[8,16]
      childNodes[2]: Text[16,17] value="<"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[17,17]:eof-before-tag-name
```

## prints {"mode":"beautify"}: code

```
a<aside></aside>&lt;
```

## prints {"mode":"minify"}: code

```
a<aside></aside><
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
a<aside></aside><
```

## prints {"mode":"copy"}: code

```
a<aside></aside><
```
