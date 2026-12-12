## tokenizes: tokens

```
open[0,6|1,5] text[6,11] close[11,18|13,17] text[18,20] open[20,26|21,25] text[26,27] open[27,30|28,29] text[30,33] close[33,37|35,36] text[37,38] close[38,45|40,44] text[45,46] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="span" name[1,5] content[6,11] startTag[0,6] endTag[11,18]
        childNodes: Text[6,11] value=" 321 "
      childNodes[1]: Text[18,20] value="\n\n"
      childNodes[2]: Element[20,45] name="span" name[21,25] content[26,38] startTag[20,26] endTag[38,45]
        childNodes[0]: Text[26,27] value=" "
        childNodes[1]: Element[27,37] name="a" name[28,29] content[30,33] startTag[27,30] endTag[33,37]
          childNodes: Text[30,33] value="321"
        childNodes[2]: Text[37,38] value=" "
      childNodes[3]: Text[45,46] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span> 321 </span>

<span> <a>321</a> </span>

```
