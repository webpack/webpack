## tokenizes: tokens

```
doctype[0,26|10,14|23,24|-1,-1] open[26,29|27,28] text[29,30] open[30,33|31,32] text[33,34] close[34,38|36,37] text[38,39] close[39,43|41,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes[0]: Doctype[0,26] name="html" publicId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[26,29] name="b" name[27,28] content[29,29] startTag[26,29]
        childNodes: Text[29,30] value="1"
      childNodes[1]: Element[30,43] name="p" name[31,32] content[33,39] startTag[30,33] endTag[39,43]
        childNodes[0]: Element[0,38] name="b"
          childNodes: Text[33,34] value="2"
        childNodes[1]: Text[38,39] value="3"
```

## parses: errors

```
warning[0,26]:unknown-doctype warning[34,38]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "a"><b>1</b><p><b>2</b>3</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "a"><b>1</b><p><b>2</b>3
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "a"><b>1<p>2</b>3</p>
```
