## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] text[13,14] open[14,17|15,16] text[17,18] close[18,22|20,21] open[22,26|23,25] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="div" name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes[0]: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
        childNodes[1]: Text[13,14] value="b"
        childNodes[2]: Element[14,22] name="i" name[15,16] content[17,18] startTag[14,17] endTag[18,22]
          childNodes: Text[17,18] value="c"
        childNodes[3]: Element[22,26] name="br" selfClosing name[23,25] content[26,26] startTag[22,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p>b<i>c</i><br /></div>
```

## prints {"mode":"minify"}: code

```
<div><p>a</p>b<i>c</i><br></div>
```

## prints {"mode":"copy"}: code

```
<div><p>a</p>b<i>c</i><br></div>
```
