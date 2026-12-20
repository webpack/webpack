## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,51|35,50] close[51,60|53,59] open[60,70|61,69] attr[78,86|-1,-1] open[70,87|71,77] text[87,88] close[88,99|90,98] close[99,108|101,107] end=108
```

## parses: tree

```
Document[0,108]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,108] name="select" name[1,7] content[8,99] startTag[0,8] endTag[99,108]
        childNodes[0]: Element[8,60] name="button" name[9,15] content[16,51] startTag[8,16] endTag[51,60]
          childNodes: Element[16,51] name="selectedcontent" name[17,32] content[33,33] startTag[16,33] endTag[33,51]
            childNodes: Text[87,88] value="B"
        childNodes[1]: Element[60,99] name="optgroup" name[61,69] content[70,88] startTag[60,70] endTag[88,99]
          childNodes: Element[70,88] name="option" name[71,77] content[87,88] startTag[70,87]
            attributes: Attribute[78,86] name="selected" name[78,86]
            childNodes: Text[87,88] value="B"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><optgroup><option selected>B</option></optgroup></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><optgroup><option selected>B</select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></selectedcontent></button><optgroup><option selected>B</optgroup></select>
```
