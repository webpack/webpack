## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,38|32,37] attr[41,46|47,51] attr[52,56|57,59] attr[60,64|66,66|65,66|66,67]" open[38,68|39,40] text[68,71] open[71,75|72,74] open[75,79|76,78] text[79,82] close[82,90|84,89] text[90,95] close[95,99|97,98] text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[38,71] name="i" name[39,40] content[68,71] startTag[38,68]
        attributes[0]: Attribute[41,51] name="class" value="note" name[41,46] value[47,51]
        attributes[1]: Attribute[52,59] name="lang" value="en" name[52,56] value[57,59]
        attributes[2]: Attribute[60,67] name="part" name[60,64] value[66,66]
        childNodes: Text[68,71] value="one"
      childNodes[1]: Element[31,90] name="table" name[32,37] content[38,82] startTag[31,38] endTag[82,90]
        childNodes: Element[71,90] name="tbody" name[72,74] content[75,90]
          childNodes: Element[71,90] name="tr" name[72,74] content[75,90] startTag[71,75]
            childNodes: Element[75,90] name="td" name[76,78] content[79,90] startTag[75,79]
              childNodes: Text[79,82] value="two"
      childNodes[2]: Element[0,99] name="i"
        attributes[0]: Attribute[-1,-1] name="class" value="note"
        attributes[1]: Attribute[-1,-1] name="lang" value="en"
        attributes[2]: Attribute[-1,-1] name="part"
        childNodes: Text[90,95] value="three"
      childNodes[3]: Text[99,100] value="\n"
```

## parses: errors

```
warning[38,68]:unexpected-start-tag-implies-table-voodoo warning[68,69]:unexpected-character-implies-table-voodoo warning[69,70]:unexpected-character-implies-table-voodoo warning[70,71]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><i class="note" lang="en" part=""
  >one</i
><table><tr><td>two</td></tr></table><i class="note" lang="en" part>three</i>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><i class=note lang=en part>one</i><table><tr><td>two</table><i class=note lang=en part>three</i>

```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<!doctype html><title>t</title><i class=note lang=en>one</i><table><tr><td>two</table><i class=note lang=en>three</i>

```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title><table><i class=note lang=en part="">one<tr><td>two</table>three</i>

```
