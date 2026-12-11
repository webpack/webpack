## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] text[9,10] close[10,15|12,14] text[15,16] open[16,20|17,19] text[20,21] close[21,26|23,25] close[26,31|28,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="ul" name[1,3] content[4,26] startTag[0,4] endTag[26,31]
        childNodes[0]: Text[4,5] value="\n"
        childNodes[1]: Element[5,15] name="li" name[6,8] content[9,10] startTag[5,9] endTag[10,15]
          childNodes: Text[9,10] value="a"
        childNodes[2]: Text[15,16] value="\n"
        childNodes[3]: Element[16,26] name="li" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
          childNodes: Text[20,21] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul>
<li>a</li>
<li>b</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul>
<li>a</li>
<li>b</ul>
```
