## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] text[9,10] close[10,14|12,13] close[14,21|16,20] comment[21,64|25,61|21,25]<!-- open[64,67|65,66] comment[67,110|71,107|67,71]<!-- close[110,114|112,113] attr[117,122|124,125|123,124|125,126]" open[114,127|115,116] text[127,131] close[131,135|133,134] end=135
```

## parses: tree

```
Document[0,135]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,135] name="body" name[1,5] content[6,135] startTag[0,6]
      childNodes[0]: Element[6,14] name="p" name[7,8] content[9,10] startTag[6,9] endTag[10,14]
        childNodes: Text[9,10] value="a"
      childNodes[1]: Element[64,114] name="p" name[65,66] content[67,110] startTag[64,67] endTag[110,114]
        childNodes: Comment[67,110] value="[if IE]><i  class=\"y\">2</i><![endif]"
      childNodes[2]: Element[114,135] name="p" name[115,116] content[127,131] startTag[114,127] endTag[131,135]
        attributes: Attribute[117,126] name="title" value="x" name[117,122] value[124,125]
        childNodes: Text[127,131] value="kept"
    childNodes[2]: Comment[21,64] value="[if IE]><b  class=\"x\">1</b><![endif]"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[64,67]:unexpected-start-tag-after-body
```

## prints {"mode":"beautify"}: code

```
<body
  ><p>a</p
  ><p><!--[if IE]><i class="y">2</i><![endif]--></p
  ><p title="x">kept</p></body
><!--[if IE]><b class="x">1</b><![endif]-->
```

## prints {"mode":"minify"}: code

```
<body><p>a<p><!--[if IE]><i  class="y">2</i><![endif]--><p title=x>kept</body><!--[if IE]><b  class="x">1</b><![endif]-->
```

## prints {"mode":"copy"}: code

```
<body><p>a</p></body><!--[if IE]><b  class="x">1</b><![endif]--><p><!--[if IE]><i  class="y">2</i><![endif]--></p><p title="x">kept</p>
```
