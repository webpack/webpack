## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] text[9,10] close[10,14|12,13] close[14,21|16,20] comment[21,61|25,58|21,25]<!-- open[61,64|62,63] comment[64,104|68,101|64,68]<!-- close[104,108|106,107] attr[111,116|118,119|117,118|119,120]" open[108,121|109,110] text[121,125] close[125,129|127,128] end=129
```

## parses: tree

```
Document[0,129]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,129] name="body" name[1,5] content[6,129] startTag[0,6]
      childNodes[0]: Element[6,14] name="p" name[7,8] content[9,10] startTag[6,9] endTag[10,14]
        childNodes: Text[9,10] value="a"
      childNodes[1]: Element[61,108] name="p" name[62,63] content[64,104] startTag[61,64] endTag[104,108]
        childNodes: Comment[64,104] value="[if IE]><i class=y>2</i><![endif]"
      childNodes[2]: Element[108,129] name="p" name[109,110] content[121,125] startTag[108,121] endTag[125,129]
        attributes: Attribute[111,120] name="title" value="x" name[111,116] value[118,119]
        childNodes: Text[121,125] value="kept"
    childNodes[2]: Comment[21,61] value="[if IE]><b class=x>1</b><![endif]"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[61,64]:unexpected-start-tag-after-body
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
<body><p>a<p><!--[if IE]><i class=y>2</i><![endif]--><p title=x>kept</body><!--[if IE]><b class=x>1</b><![endif]-->
```

## prints {"mode":"copy"}: code

```
<body><p>a</p></body><!--[if IE]><b class=x>1</b><![endif]--><p><!--[if IE]><i class=y>2</i><![endif]--></p><p title="x">kept</p>
```
