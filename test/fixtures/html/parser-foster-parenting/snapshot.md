## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,31] open[31,38|32,37] open[38,41|39,40] text[41,47] open[47,51|48,50] open[51,55|52,54] text[55,59] close[59,64|61,63] close[64,69|66,68] text[69,74] close[74,78|76,77] text[78,82] close[82,90|84,89] text[90,92] open[92,99|93,98] text[99,102] open[102,105|103,104] text[105,108] close[108,112|110,111] text[112,117] open[117,121|118,120] open[121,125|122,124] text[125,126] close[126,131|128,130] close[131,136|133,135] close[136,144|138,143] text[144,145] close[145,152|147,151] text[152,153] close[153,160|155,159] text[160,161] end=161
```

## parses: tree

```
Document[0,161]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,161] name="html" name[17,21] content[22,161] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,161] name="body" name[24,28] content[29,161] startTag[23,29]
      childNodes[0]: Text[29,31] value="\n\t"
      childNodes[1]: Element[38,47] name="b" name[39,40] content[41,47] startTag[38,41]
        childNodes: Text[41,47] value="before"
      childNodes[2]: Element[0,78] name="b"
        childNodes: Text[69,74] value="after"
      childNodes[3]: Text[78,82] value="tail"
      childNodes[4]: Element[31,90] name="table" name[32,37] content[38,82] startTag[31,38] endTag[82,90]
        childNodes: Element[47,82] name="tbody" name[48,50] content[51,82]
          childNodes: Element[47,64] name="tr" name[48,50] content[51,64] startTag[47,51]
            childNodes: Element[51,64] name="td" name[52,54] content[55,59] startTag[51,55] endTag[59,64]
              childNodes: Text[55,59] value="cell"
      childNodes[5]: Text[90,92] value="\n\tone"
      childNodes[6]: Element[102,112] name="b" name[103,104] content[105,108] startTag[102,105] endTag[108,112]
        childNodes: Text[105,108] value="two"
      childNodes[7]: Text[112,117] value="three"
      childNodes[8]: Element[92,144] name="table" name[93,98] content[99,136] startTag[92,99] endTag[136,144]
        childNodes: Element[117,136] name="tbody" name[118,120] content[121,136]
          childNodes: Element[117,131] name="tr" name[118,120] content[121,131] startTag[117,121]
            childNodes: Element[121,131] name="td" name[122,124] content[125,126] startTag[121,125] endTag[126,131]
              childNodes: Text[125,126] value="x"
      childNodes[9]: Text[144,161] value="\n\n\n"
```

## parses: errors

```
warning[38,41]:unexpected-start-tag-implies-table-voodoo warning[41,42]:unexpected-character-implies-table-voodoo warning[42,43]:unexpected-character-implies-table-voodoo warning[43,44]:unexpected-character-implies-table-voodoo warning[44,45]:unexpected-character-implies-table-voodoo warning[45,46]:unexpected-character-implies-table-voodoo warning[46,47]:unexpected-character-implies-table-voodoo warning[69,70]:unexpected-character-implies-table-voodoo warning[70,71]:unexpected-character-implies-table-voodoo warning[71,72]:unexpected-character-implies-table-voodoo warning[72,73]:unexpected-character-implies-table-voodoo warning[73,74]:unexpected-character-implies-table-voodoo warning[74,78]:unexpected-end-tag-implies-table-voodoo warning[78,79]:unexpected-character-implies-table-voodoo warning[79,80]:unexpected-character-implies-table-voodoo warning[80,81]:unexpected-character-implies-table-voodoo warning[81,82]:unexpected-character-implies-table-voodoo warning[99,100]:unexpected-character-implies-table-voodoo warning[100,101]:unexpected-character-implies-table-voodoo warning[101,102]:unexpected-character-implies-table-voodoo warning[102,105]:unexpected-start-tag-implies-table-voodoo warning[105,106]:unexpected-character-implies-table-voodoo warning[106,107]:unexpected-character-implies-table-voodoo warning[107,108]:unexpected-character-implies-table-voodoo warning[108,112]:unexpected-end-tag-implies-table-voodoo warning[112,113]:unexpected-character-implies-table-voodoo warning[113,114]:unexpected-character-implies-table-voodoo warning[114,115]:unexpected-character-implies-table-voodoo warning[115,116]:unexpected-character-implies-table-voodoo warning[116,117]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html><body>
	<b>before</b><b>after</b>tail<table><tr><td>cell</td></tr></table>
	one<b>two</b>three<table><tr><td>x</td></tr></table>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
	<b>before</b><b>after</b>tail<table><tr><td>cell</table>
	one<b>two</b>three<table><tr><td>x</table>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<body>
	<table><b>before<tr><td>cell</td></tr>after</b>tail</table>
	<table>one<b>two</b>three<tr><td>x</td></tr></table>
</body>
</html>

```
