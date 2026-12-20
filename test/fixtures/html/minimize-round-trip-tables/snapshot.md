## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,18|15,17] open[18,22|19,21] text[22,23] close[23,28|25,27] close[28,33|30,32] close[33,41|35,40] open[41,48|42,47] open[48,52|49,51] open[52,56|53,55] text[56,57] close[57,62|59,61] close[62,67|64,66] close[67,75|69,74] open[75,82|76,81] open[82,86|83,85] open[86,90|87,89] text[90,91] close[91,96|93,95] close[96,101|98,100] close[101,109|103,108] close[109,117|111,116] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,117] name="table" name[1,6] content[7,109] startTag[0,7] endTag[109,117]
        childNodes[0]: Element[7,33] name="thead" name[8,13] content[14,33] startTag[7,14]
          childNodes: Element[14,28] name="tr" name[15,17] content[18,28] startTag[14,18]
            childNodes: Element[18,28] name="th" name[19,21] content[22,23] startTag[18,22] endTag[23,28]
              childNodes: Text[22,23] value="h"
        childNodes[1]: Element[41,67] name="tbody" name[42,47] content[48,67] startTag[41,48]
          childNodes: Element[48,62] name="tr" name[49,51] content[52,62] startTag[48,52]
            childNodes: Element[52,62] name="td" name[53,55] content[56,57] startTag[52,56] endTag[57,62]
              childNodes: Text[56,57] value="a"
        childNodes[2]: Element[75,101] name="tfoot" name[76,81] content[82,101] startTag[75,82]
          childNodes: Element[82,96] name="tr" name[83,85] content[86,96] startTag[82,86]
            childNodes: Element[86,96] name="td" name[87,89] content[90,91] startTag[86,90] endTag[91,96]
              childNodes: Text[90,91] value="f"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table
  ><thead><tr><th>h</th></tr></thead
  ><tbody><tr><td>a</td></tr></tbody
  ><tfoot><tr><td>f</td></tr></tfoot></table
>
```

## prints {"mode":"minify"}: code

```
<table><thead><tr><th>h<tbody><tr><td>a<tfoot><tr><td>f</table>
```

## prints {"mode":"copy"}: code

```
<table><thead><tr><th>h</th></tr></thead><tbody><tr><td>a</td></tr></tbody><tfoot><tr><td>f</td></tr></tfoot></table>
```
