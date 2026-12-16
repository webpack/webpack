## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] comment[17,25|21,22|17,21]<!-- attr[30,34|36,37|35,36|37,38]' open[25,39|26,29] close[39,45|41,44] close[45,56|47,55] open[56,60|57,59] open[60,64|61,63] text[64,65] close[65,73|67,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,73] name="table" name[1,6] content[7,65] startTag[0,7] endTag[65,73]
        childNodes[0]: Element[7,45] name="colgroup" name[8,16] content[17,45] startTag[7,17]
          childNodes[0]: Comment[17,25] value="c"
          childNodes[1]: Element[25,39] name="col" selfClosing name[26,29] content[39,39] startTag[25,39]
            attributes: Attribute[30,38] name="span" value="2" name[30,34] value[36,37]
        childNodes[1]: Element[56,73] name="tbody" name[57,59] content[60,73]
          childNodes: Element[56,73] name="tr" name[57,59] content[60,73] startTag[56,60]
            childNodes: Element[60,73] name="td" name[61,63] content[64,73] startTag[60,64]
              childNodes: Text[64,65] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[39,45]:no-end-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><!--c--><col span="2" /></colgroup><tr><td>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><col span=2><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><!--c--><col span='2'></col></colgroup><tr><td>x</table>
```
