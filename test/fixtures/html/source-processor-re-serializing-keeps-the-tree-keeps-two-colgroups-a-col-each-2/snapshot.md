## tokenizes: tokens

```
text[0,1] open[1,8|2,7] open[8,13|9,12] open[13,23|14,22] open[23,28|24,27] close[28,36|30,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="y"
      childNodes[1]: Element[1,36] name="table" name[2,7] content[8,28] startTag[1,8] endTag[28,36]
        childNodes[0]: Element[8,13] name="colgroup" name[9,12] content[13,13]
          childNodes: Element[8,13] name="col" selfClosing name[9,12] content[13,13] startTag[8,13]
        childNodes[1]: Element[13,28] name="colgroup" name[14,22] content[23,28] startTag[13,23]
          childNodes: Element[23,28] name="col" selfClosing name[24,27] content[28,28] startTag[23,28]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
y<table><col /><colgroup><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
y<table><col><colgroup><col></table>
```

## prints {"mode":"copy"}: code

```
y<table><col><colgroup><col></table>
```
