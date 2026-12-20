## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,51|35,50] close[51,60|53,59] attr[68,76|-1,-1] open[60,77|61,67] comment[77,117|81,114|77,81]<!-- close[117,126|119,125] close[126,135|128,134] attr[138,143|145,146|144,145|146,147]" open[135,148|136,137] text[148,152] close[152,156|154,155] end=156
```

## parses: tree

```
Document[0,156]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,135] name="select" name[1,7] content[8,126] startTag[0,8] endTag[126,135]
        childNodes[0]: Element[8,60] name="button" name[9,15] content[16,51] startTag[8,16] endTag[51,60]
          childNodes: Element[16,51] name="selectedcontent" name[17,32] content[33,33] startTag[16,33] endTag[33,51]
            childNodes: Comment[77,117] value="[if IE]><b class=x>1</b><![endif]"
        childNodes[1]: Element[60,126] name="option" name[61,67] content[77,117] startTag[60,77] endTag[117,126]
          attributes: Attribute[68,76] name="selected" name[68,76]
          childNodes: Comment[77,117] value="[if IE]><b class=x>1</b><![endif]"
      childNodes[1]: Element[135,156] name="p" name[136,137] content[148,152] startTag[135,148] endTag[152,156]
        attributes: Attribute[138,147] name="title" value="x" name[138,143] value[145,146]
        childNodes: Text[148,152] value="kept"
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
<select><button><selectedcontent></selectedcontent></button><option selected><!--[if IE]><b class=x>1</b><![endif]--></select><p title=x>kept
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></selectedcontent></button><option selected><!--[if IE]><b class=x>1</b><![endif]--></option></select><p title="x">kept</p>
```
