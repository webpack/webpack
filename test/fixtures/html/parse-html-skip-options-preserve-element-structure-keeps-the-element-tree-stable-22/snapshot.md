## tokenizes: tokens

```
open[0,7|1,6] text[7,16] open[16,20|17,19] text[20,21] close[21,26|23,25] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes[0]: Text[7,16] value=" \t"
        childNodes[1]: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
              childNodes: Text[20,21] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-cell-in-table-body
```

## prints {"mode":"beautify"}: code

```
<table>&#32;&#9;<td>a</td></table>
```

## prints {"mode":"minify"}: code

```
<table> 	<td>a</table>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[16,26] name="tbody" name[17,19] content[20,26]
          childNodes: Element[16,26] name="tr" name[17,19] content[20,26]
            childNodes: Element[16,26] name="td" name[17,19] content[20,21] startTag[16,20] endTag[21,26]
```

## prints {"mode":"copy"}: code

```
<table>&#32;&#9;<td>a</td></table>
```
