## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,51|35,50] close[51,60|53,59] attr[68,76|-1,-1] open[60,77|61,67] comment[77,120|81,117|77,81]<!-- close[120,129|122,128] close[129,138|131,137] attr[141,146|148,149|147,148|149,150]" open[138,151|139,140] text[151,155] close[155,159|157,158] end=159
```

## parses: tree

```
Document[0,159]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,138] name="select" name[1,7] content[8,129] startTag[0,8] endTag[129,138]
        childNodes[0]: Element[8,60] name="button" name[9,15] content[16,51] startTag[8,16] endTag[51,60]
          childNodes: Element[16,51] name="selectedcontent" name[17,32] content[33,33] startTag[16,33] endTag[33,51]
            childNodes: Comment[77,120] value="[if IE]><b  class=\"x\">1</b><![endif]"
        childNodes[1]: Element[60,129] name="option" name[61,67] content[77,120] startTag[60,77] endTag[120,129]
          attributes: Attribute[68,76] name="selected" name[68,76]
          childNodes: Comment[77,120] value="[if IE]><b  class=\"x\">1</b><![endif]"
      childNodes[1]: Element[138,159] name="p" name[139,140] content[151,155] startTag[138,151] endTag[155,159]
        attributes: Attribute[141,150] name="title" value="x" name[141,146] value[148,149]
        childNodes: Text[151,155] value="kept"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option selected><!--[if IE]><b class="x">1</b><![endif]--></option></select
><p title="x">kept</p>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option selected><!--[if IE]><b  class="x">1</b><![endif]--></select><p title=x>kept
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></selectedcontent></button><option selected><!--[if IE]><b  class="x">1</b><![endif]--></option></select><p title="x">kept</p>
```
