## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] close[11,18|13,17] attr[25,27|29,30|28,29|30,31]" open[18,33|19,23] comment[33,77|37,74|33,37]<!-- attr[81,86|88,89|87,88|89,90]" open[77,92|78,79] text[92,93] close[93,97|95,96] comment[97,111|101,108|97,101]<!-- close[111,118|113,117] close[118,124|120,123] comment[124,168|128,165|124,128]<!-- text[168,169] end=169
```

## parses: tree

```
Document[0,169]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,124] name="div" name[7,10] content[11,118] startTag[6,11] endTag[118,124]
          childNodes: Element[18,33] name="form" name[19,23] content[33,33] startTag[18,33]
            attributes: Attribute[25,31] name="id" value="f" name[25,27] value[29,30]
            childNodes[0]: Comment[33,77] value="[if IE]><b  class=\"x\" >1</b><![endif]"
            childNodes[1]: Element[77,97] name="i" name[78,79] content[92,93] startTag[77,92] endTag[93,97]
              attributes: Attribute[81,90] name="class" value="y" name[81,86] value[88,89]
              childNodes: Text[92,93] value="2"
            childNodes[2]: Comment[97,111] value=" plain "
      childNodes[1]: Comment[124,168] value="[if IE]><u  class=\"z\" >3</u><![endif]"
      childNodes[2]: Text[168,169] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[11,18]:end-tag-too-early-ignored
```

## prints {"mode":"beautify"}: code

```
<form><div></form><form  id="f" ><!--[if IE]><b  class="x" >1</b><![endif]--><i  class="y" >2</i><!-- plain --></form></div><!--[if IE]><u  class="z" >3</u><![endif]-->

```

## prints {"mode":"minify"}: code

```
<form><div></form><form id=f><!--[if IE]><b  class="x" >1</b><![endif]--><i class=y>2</i><!-- plain --></form></div><!--[if IE]><u  class="z" >3</u><![endif]-->

```

## prints {"print":"htmlMinify","minifyConditionalComments":true,"css":{}}: code

```
<form><div></form><form id=f><!--[if IE]><b class=x>1</b><![endif]--><i class=y>2</i><!-- plain --></form></div><!--[if IE]><u class=z>3</u><![endif]-->

```
