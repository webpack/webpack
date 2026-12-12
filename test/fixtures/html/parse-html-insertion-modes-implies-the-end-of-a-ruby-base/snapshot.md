## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] text[12,13] open[13,17|14,16] text[17,18] open[18,22|19,21] close[22,29|24,28] close[29,36|31,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,36] name="html" name[1,5] content[6,29] startTag[0,6] endTag[29,36]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[6,29] name="ruby" name[7,11] content[12,22] startTag[6,12] endTag[22,29]
        childNodes[0]: Text[12,13] value="a"
        childNodes[1]: Element[13,18] name="rb" name[14,16] content[17,18] startTag[13,17]
          childNodes: Text[17,18] value="b"
        childNodes[2]: Element[18,22] name="rb" name[19,21] content[22,22] startTag[18,22]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><ruby>a<rb>b</rb><rb></rb></ruby></html>
```

## prints {"mode":"minify"}: code

```
<ruby>a<rb>b</rb><rb></rb></ruby></html>
```

## prints {"mode":"copy"}: code

```
<html><ruby>a<rb>b<rb></ruby></html>
```
