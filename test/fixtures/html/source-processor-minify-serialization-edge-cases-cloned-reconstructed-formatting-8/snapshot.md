## tokenizes: tokens

```
text[0,1] close[1,6|3,5] text[6,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,6] name="br" selfClosing name[2,5] content[6,1] endTag[1,6]
      childNodes[2]: Text[6,7] value="b"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,6]:unexpected-end-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
a<br />b
```

## prints {"mode":"copy"}: code

```
a</br>b
```

## prints {"mode":"minify"}: code

```
a<br>b
```
