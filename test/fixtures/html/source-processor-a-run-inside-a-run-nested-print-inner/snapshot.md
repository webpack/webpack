## tokenizes: tokens

```
open[0,3|1,2] text[3,8] open[8,11|9,10] text[11,12] close[12,16|14,15] text[16,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
        childNodes[0]: Text[3,8] value="  a  "
        childNodes[1]: Element[8,16] name="b" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
          childNodes: Text[11,12] value="b"
        childNodes[2]: Text[16,18] value="  "
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>  a  <b>b</b>  </p>
```

## prints {"mode":"minify"}: code

```
<p>  a  <b>b</b>  
```
