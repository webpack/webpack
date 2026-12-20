## tokenizes: tokens

```
open[0,3|1,2] text[3,8] close[8,12|10,11] text[12,30] open[30,38|31,37] text[38,42] close[42,51|44,50] text[51,53] open[53,58|54,57] open[58,61|59,60] text[61,66] close[66,70|68,69] text[70,88] open[88,96|89,95] text[96,100] close[100,109|102,108] text[109,110] close[110,116|112,115] text[116,117] open[117,122|118,121] open[122,127|123,126] open[127,130|128,129] text[130,135] close[135,139|137,138] text[139,157] open[157,165|158,164] text[165,169] close[169,178|171,177] text[178,179] close[179,185|181,184] close[185,191|187,190] text[191,192] end=192
```

## parses: tree

```
Document[0,192]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="a" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
        childNodes: Text[3,8] value="Lorem"
      childNodes[1]: Text[12,30] value=", ispum dolor sit "
      childNodes[2]: Element[30,51] name="strong" name[31,37] content[38,42] startTag[30,38] endTag[42,51]
        childNodes: Text[38,42] value="amet"
      childNodes[3]: Text[51,53] value=".\n"
      childNodes[4]: Element[53,116] name="div" name[54,57] content[58,110] startTag[53,58] endTag[110,116]
        childNodes[0]: Element[58,70] name="a" name[59,60] content[61,66] startTag[58,61] endTag[66,70]
          childNodes: Text[61,66] value="Lorem"
        childNodes[1]: Text[70,88] value=", ispum dolor sit "
        childNodes[2]: Element[88,109] name="strong" name[89,95] content[96,100] startTag[88,96] endTag[100,109]
          childNodes: Text[96,100] value="amet"
        childNodes[3]: Text[109,110] value="."
      childNodes[5]: Text[116,117] value="\n"
      childNodes[6]: Element[117,191] name="div" name[118,121] content[122,185] startTag[117,122] endTag[185,191]
        childNodes: Element[122,185] name="div" name[123,126] content[127,179] startTag[122,127] endTag[179,185]
          childNodes[0]: Element[127,139] name="a" name[128,129] content[130,135] startTag[127,130] endTag[135,139]
            childNodes: Text[130,135] value="Lorem"
          childNodes[1]: Text[139,157] value=", ispum dolor sit "
          childNodes[2]: Element[157,178] name="strong" name[158,164] content[165,169] startTag[157,165] endTag[169,178]
            childNodes: Text[165,169] value="amet"
          childNodes[3]: Text[178,179] value="."
      childNodes[7]: Text[191,192] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a>Lorem</a>, ispum dolor sit <strong>amet</strong>.
<div><a>Lorem</a>, ispum dolor sit <strong>amet</strong>.</div>
<div><div><a>Lorem</a>, ispum dolor sit <strong>amet</strong>.</div></div>

```
