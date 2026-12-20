## tokenizes: tokens

```
open[0,6|1,5] text[6,9] open[9,13|10,12] attr[21,28|30,36|29,30|36,37]" open[13,38|14,20] text[38,42] close[42,51|44,50] close[51,56|53,55] text[56,59] open[59,63|60,62] attr[71,78|80,85|79,80|85,86]" open[63,87|64,70] text[87,90] close[90,99|92,98] close[99,104|101,103] text[104,107] open[107,111|108,110] attr[119,126|128,135|127,128|135,136]" open[111,137|112,118] text[137,142] close[142,151|144,150] close[151,156|153,155] text[156,157] close[157,164|159,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,164] name="menu" name[1,5] content[6,157] startTag[0,6] endTag[157,164]
        childNodes[0]: Text[6,9] value="\n  "
        childNodes[1]: Element[9,56] name="li" name[10,12] content[13,51] startTag[9,13] endTag[51,56]
          childNodes: Element[13,51] name="button" name[14,20] content[38,42] startTag[13,38] endTag[42,51]
            attributes: Attribute[21,37] name="onclick" value="copy()" name[21,28] value[30,36]
            childNodes: Text[38,42] value="Copy"
        childNodes[2]: Text[56,59] value="\n  "
        childNodes[3]: Element[59,104] name="li" name[60,62] content[63,99] startTag[59,63] endTag[99,104]
          childNodes: Element[63,99] name="button" name[64,70] content[87,90] startTag[63,87] endTag[90,99]
            attributes: Attribute[71,86] name="onclick" value="cut()" name[71,78] value[80,85]
            childNodes: Text[87,90] value="Cut"
        childNodes[4]: Text[104,107] value="\n  "
        childNodes[5]: Element[107,156] name="li" name[108,110] content[111,151] startTag[107,111] endTag[151,156]
          childNodes: Element[111,151] name="button" name[112,118] content[137,142] startTag[111,137] endTag[142,151]
            attributes: Attribute[119,136] name="onclick" value="paste()" name[119,126] value[128,135]
            childNodes: Text[137,142] value="Paste"
        childNodes[6]: Text[156,157] value="\n"
      childNodes[1]: Text[164,165] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<menu>
  <li><button onclick="copy()">Copy</button></li>
  <li><button onclick="cut()">Cut</button></li>
  <li><button onclick="paste()">Paste</button></li>
</menu>

```

## prints {"mode":"minify"}: code

```
<menu>
  <li><button onclick=copy()>Copy</button></li>
  <li><button onclick=cut()>Cut</button></li>
  <li><button onclick=paste()>Paste</button></li>
</menu>

```
