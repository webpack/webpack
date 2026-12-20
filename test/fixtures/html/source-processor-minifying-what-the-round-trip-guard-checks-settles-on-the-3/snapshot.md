## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] text[11,12] open[12,15|13,14] text[15,16] close[16,20|18,19] close[20,24|22,23] open[24,27|25,26] attr[30,34|35,37] open[27,38|28,29] text[38,39] close[39,43|41,42] close[43,47|45,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="a" name[1,2] content[11,20] startTag[0,11] endTag[20,24]
        attributes: Attribute[3,10] name="href" value="/x" name[3,7] value[8,10]
        childNodes[0]: Text[11,12] value="a"
        childNodes[1]: Element[12,20] name="b" name[13,14] content[15,16] startTag[12,15] endTag[16,20]
          childNodes: Text[15,16] value=" "
      childNodes[1]: Element[24,47] name="b" name[25,26] content[27,43] startTag[24,27] endTag[43,47]
        childNodes: Element[27,43] name="a" name[28,29] content[38,39] startTag[27,38] endTag[39,43]
          attributes: Attribute[30,37] name="href" value="/y" name[30,34] value[35,37]
          childNodes: Text[38,39] value="b"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="/x">a<b> </b></a><b><a href="/y">b</a></b>
```

## prints {"mode":"minify"}: code

```
<a href=/x>a<b> </b></a><b><a href=/y>b</a></b>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<a href=/x>a<b> </b></a><b><a href=/y>b</a></b>
```

## prints {"mode":"copy"}: code

```
<a href=/x>a<b> </b></a><b><a href=/y>b</a></b>
```
