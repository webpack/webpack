## tokenizes: tokens

```
open[0,7|1,6] comment[7,47|11,44|7,11]<!-- open[47,52|48,51] comment[52,92|56,89|52,56]<!-- close[92,98|94,97] open[98,102|99,101] attr[106,111|113,114|112,113|114,115]" open[102,116|103,105] text[116,117] close[117,122|119,121] close[122,127|124,126] close[127,135|129,134] attr[138,143|145,146|144,145|146,147]" open[135,148|136,137] text[148,152] close[152,156|154,155] end=156
```

## parses: tree

```
Document[0,156]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[47,98] name="div" name[48,51] content[52,92] startTag[47,52] endTag[92,98]
        childNodes: Comment[52,92] value="[if IE]><i class=y>2</i><![endif]"
      childNodes[1]: Element[0,135] name="table" name[1,6] content[7,127] startTag[0,7] endTag[127,135]
        childNodes[0]: Comment[7,47] value="[if IE]><b class=x>1</b><![endif]"
        childNodes[1]: Element[98,127] name="tbody" name[99,101] content[102,127]
          childNodes: Element[98,122] name="tr" name[99,101] content[102,122] startTag[98,102]
            childNodes: Element[102,122] name="td" name[103,105] content[116,117] startTag[102,116] endTag[117,122]
              attributes: Attribute[106,115] name="title" value="t" name[106,111] value[113,114]
              childNodes: Text[116,117] value="c"
      childNodes[2]: Element[135,156] name="p" name[136,137] content[148,152] startTag[135,148] endTag[152,156]
        attributes: Attribute[138,147] name="title" value="x" name[138,143] value[145,146]
        childNodes: Text[148,152] value="kept"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[47,52]:unexpected-start-tag-implies-table-voodoo warning[92,98]:unexpected-end-tag-implies-table-voodoo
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
<div><!--[if IE]><i class=y>2</i><![endif]--></div><table><!--[if IE]><b class=x>1</b><![endif]--><tr><td title=t>c</table><p title=x>kept
```

## prints {"mode":"copy"}: code

```
<table><!--[if IE]><b class=x>1</b><![endif]--><div><!--[if IE]><i class=y>2</i><![endif]--></div><tr><td title="t">c</td></tr></table><p title="x">kept</p>
```
