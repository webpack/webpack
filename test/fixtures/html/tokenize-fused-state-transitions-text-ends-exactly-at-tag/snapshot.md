## tokenizes: tokens

```
text[0,2] open[2,5|3,4] text[5,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,2] value="ab"
      childNodes[1]: Element[2,6] name="i" name[3,4] content[5,6] startTag[2,5]
        childNodes: Text[5,6] value="c"
```

## parses: errors

```
warning[0,2]:expected-doctype-but-got-chars warning[6,6]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
ab<i>c</i>
```

## prints {"mode":"copy"}: code

```
ab<i>c
```
