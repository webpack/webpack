## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] warning[26,27]:missing-end-tag-name text[23,24] text[27,28] open[28,32|29,31] open[32,36|33,35] text[36,37] close[37,42|39,41] close[42,47|44,46] close[47,55|49,54] text[55,56] open[56,63|57,62] warning[66,67]:missing-end-tag-name text[63,64] text[67,68] open[68,72|69,71] open[72,76|73,75] text[76,77] close[77,82|79,81] close[82,87|84,86] close[87,95|89,94] text[95,96] open[96,103|97,102] warning[106,107]:missing-end-tag-name text[103,104] text[107,108] open[108,112|109,111] open[112,116|113,115] text[116,117] close[117,122|119,121] close[122,127|124,126] close[127,135|129,134] text[135,136] end=136
```

## parses: tree

```
Document[0,136]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[23,24] value="xy"
      childNodes[1]: Element[16,55] name="table" name[17,22] content[23,47] startTag[16,23] endTag[47,55]
        childNodes: Element[28,47] name="tbody" name[29,31] content[32,47]
          childNodes: Element[28,42] name="tr" name[29,31] content[32,42] startTag[28,32]
            childNodes: Element[32,42] name="td" name[33,35] content[36,37] startTag[32,36] endTag[37,42]
              childNodes: Text[36,37] value="1"
      childNodes[2]: Text[55,56] value="\n"
      childNodes[3]: Element[56,95] name="table" name[57,62] content[63,87] startTag[56,63] endTag[87,95]
        childNodes[0]: Text[63,68] value="\n "
        childNodes[1]: Element[68,87] name="tbody" name[69,71] content[72,87]
          childNodes: Element[68,82] name="tr" name[69,71] content[72,82] startTag[68,72]
            childNodes: Element[72,82] name="td" name[73,75] content[76,77] startTag[72,76] endTag[77,82]
              childNodes: Text[76,77] value="2"
      childNodes[4]: Text[95,96] value="\n z"
      childNodes[5]: Element[96,135] name="table" name[97,102] content[103,127] startTag[96,103] endTag[127,135]
        childNodes: Element[108,127] name="tbody" name[109,111] content[112,127]
          childNodes: Element[108,122] name="tr" name[109,111] content[112,122] startTag[108,112]
            childNodes: Element[112,122] name="td" name[113,115] content[116,117] startTag[112,116] endTag[117,122]
              childNodes: Text[116,117] value="3"
      childNodes[6]: Text[135,136] value="\n"
```

## parses: errors

```
warning[26,27]:missing-end-tag-name warning[23,24]:unexpected-character-implies-table-voodoo warning[27,28]:unexpected-character-implies-table-voodoo warning[66,67]:missing-end-tag-name warning[106,107]:missing-end-tag-name warning[103,104]:unexpected-character-implies-table-voodoo warning[107,108]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<!doctype html>xy<table><tr><td>1</td></tr></table>
<table>
 <tr><td>2</td></tr></table>
 z<table><tr><td>3</td></tr></table>

```

## prints {"mode":"minify"}: code

```
<!doctype html>xy<table><tr><td>1</table>
<table>
 <tr><td>2</table>
 z<table><tr><td>3</table>

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<table>x</>y<tr><td>1</td></tr></table>
<table>
</> <tr><td>2</td></tr></table>
<table> </>z<tr><td>3</td></tr></table>

```
