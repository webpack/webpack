## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] open[15,19|16,18] open[19,23|20,22] text[23,24] close[24,29|26,28] open[29,37|30,36] close[37,46|39,45] close[46,51|48,50] open[51,55|52,54] open[55,59|56,58] open[59,63|60,62] text[63,64] close[64,69|66,68] close[69,74|71,73] close[74,82|76,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="table" name[1,6] content[7,74] startTag[0,7] endTag[74,82]
        childNodes: Element[7,82] name="tbody" name[8,10] content[11,82]
          childNodes: Element[7,82] name="tr" name[8,10] content[11,82] startTag[7,11]
            childNodes[0]: Element[11,51] name="td" name[12,14] content[15,51] startTag[11,15]
              childNodes: Element[15,51] name="ul" name[16,18] content[19,46] startTag[15,19] endTag[46,51]
                childNodes[0]: Element[19,29] name="li" name[20,22] content[23,24] startTag[19,23] endTag[24,29]
                  childNodes: Text[23,24] value="a"
                childNodes[1]: Element[29,46] name="script" name[30,36] content[37,37] startTag[29,37] endTag[37,46]
            childNodes[1]: Element[51,82] name="td" name[52,54] content[55,82] startTag[51,55]
              childNodes: Element[55,74] name="ul" name[56,58] content[59,69] startTag[55,59] endTag[69,74]
                childNodes: Element[59,69] name="li" name[60,62] content[63,64] startTag[59,63] endTag[64,69]
                  childNodes: Text[63,64] value="b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table
  ><tr
    ><td><ul><li>a</li><script></script></ul></td
    ><td><ul><li>b</li></ul></td></tr
  ></table
>
```

## prints {"mode":"minify"}: code

```
<table><tr><td><ul><li>a</li><script></script></ul><td><ul><li>b</ul></table>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<table><tr><td><ul><li>a</li><script></script></ul><td><ul><li>b</ul></table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td><ul><li>a</li><script></script></ul><td><ul><li>b</li></ul></table>
```
