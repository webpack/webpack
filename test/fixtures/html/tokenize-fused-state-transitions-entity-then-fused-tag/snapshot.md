## tokenizes: tokens

```
text[0,7] open[7,10|8,9] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,7] value="a&b"
      childNodes[1]: Element[7,10] name="i" name[8,9] content[10,10] startTag[7,10]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-chars warning[10,10]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
a&amp;b<i></i>
```

## prints {"mode":"minify"}: code

```
a&b<i></i>
```

## prints {"mode":"copy"}: code

```
a&amp;b<i>
```
