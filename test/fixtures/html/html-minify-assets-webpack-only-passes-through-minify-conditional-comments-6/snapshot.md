## tokenizes: tokens

```
open[0,7|1,6] comment[7,50|11,47|7,11]<!-- open[50,55|51,54] comment[55,98|59,95|55,59]<!-- close[98,104|100,103] open[104,108|105,107] attr[112,117|119,120|118,119|120,121]" open[108,122|109,111] text[122,123] close[123,128|125,127] close[128,133|130,132] close[133,141|135,140] attr[144,149|151,152|150,151|152,153]" open[141,154|142,143] text[154,158] close[158,162|160,161] end=162
```

## parses: tree

```
Document[0,162]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[50,104] name="div" name[51,54] content[55,98] startTag[50,55] endTag[98,104]
        childNodes: Comment[55,98] value="[if IE]><i  class=\"y\">2</i><![endif]"
      childNodes[1]: Element[0,141] name="table" name[1,6] content[7,133] startTag[0,7] endTag[133,141]
        childNodes[0]: Comment[7,50] value="[if IE]><b  class=\"x\">1</b><![endif]"
        childNodes[1]: Element[104,133] name="tbody" name[105,107] content[108,133]
          childNodes: Element[104,128] name="tr" name[105,107] content[108,128] startTag[104,108]
            childNodes: Element[108,128] name="td" name[109,111] content[122,123] startTag[108,122] endTag[123,128]
              attributes: Attribute[112,121] name="title" value="t" name[112,117] value[119,120]
              childNodes: Text[122,123] value="c"
      childNodes[2]: Element[141,162] name="p" name[142,143] content[154,158] startTag[141,154] endTag[158,162]
        attributes: Attribute[144,153] name="title" value="x" name[144,149] value[151,152]
        childNodes: Text[154,158] value="kept"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[50,55]:unexpected-start-tag-implies-table-voodoo warning[98,104]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<div
  ><!--[if IE]><i class="y">2</i><![endif]--></div
><table
  ><!--[if IE]><b class="x">1</b><![endif]--><tr
    ><td title="t">c</td></tr
  ></table
><p title="x">kept</p>
```

## prints {"mode":"minify"}: code

```
<div><!--[if IE]><i  class="y">2</i><![endif]--></div><table><!--[if IE]><b  class="x">1</b><![endif]--><tr><td title=t>c</table><p title=x>kept
```

## prints {"mode":"copy"}: code

```
<table><!--[if IE]><b  class="x">1</b><![endif]--><div><!--[if IE]><i  class="y">2</i><![endif]--></div><tr><td title="t">c</td></tr></table><p title="x">kept</p>
```
