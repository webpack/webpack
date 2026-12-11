## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,25|19,24] open[25,29|26,28] open[29,32|30,31] open[32,39|33,38] close[39,47|41,46] open[47,50|48,49] close[50,55|52,54] open[55,58|56,57] close[58,66|60,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,18] name="a" name[16,17] content[18,18] startTag[15,18]
        childNodes[0]: Element[55,58] name="a" name[56,57] content[58,58] startTag[55,58]
        childNodes[1]: Element[18,66] name="table" name[19,24] content[25,58] startTag[18,25] endTag[58,66]
          childNodes: Element[25,58] name="tbody" name[26,28] content[29,58]
            childNodes: Element[25,55] name="tr" name[26,28] content[29,50] endTag[50,55]
              childNodes: Element[25,55] name="td" name[26,28] content[29,55] startTag[25,29]
                childNodes[0]: Element[29,50] name="a" name[30,31] content[32,50] startTag[29,32]
                  childNodes: Element[32,47] name="table" name[33,38] content[39,39] startTag[32,39] endTag[39,47]
                childNodes[1]: Element[47,50] name="a" name[48,49] content[50,50] startTag[47,50]
```

## parses: errors

```
warning[25,29]:unexpected-cell-in-table-body warning[47,50]:unexpected-start-tag-implies-end-tag warning[50,55]:unexpected-cell-end-tag warning[55,58]:unexpected-start-tag-implies-table-voodoo warning[55,58]:unexpected-start-tag-implies-end-tag warning[55,58]:adoption-agency-4.4
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><a><table><td><a><table></table><a></tr><a></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><a><table><td><a><table></table><a></tr><a></table>
```
