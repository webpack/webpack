## tokenizes: tokens

```
attr[3,7|9,11|8,9|11,12]" open[0,13|1,2] text[13,14] open[14,17|15,16] text[17,18] attr[21,25|27,29|26,27|29,30]" open[18,31|19,20] text[31,32] close[32,36|34,35] close[36,40|38,39] close[40,44|42,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="a" name[1,2] content[13,31] startTag[0,13]
        attributes: Attribute[3,12] name="href" value="/x" name[3,7] value[9,11]
        childNodes[0]: Text[13,14] value="a"
        childNodes[1]: Element[14,31] name="b" name[15,16] content[17,31] startTag[14,17]
          childNodes: Text[17,18] value="\n"
      childNodes[1]: Element[0,40] name="b"
        childNodes: Element[18,36] name="a" name[19,20] content[31,32] startTag[18,31] endTag[32,36]
          attributes: Attribute[21,30] name="href" value="/y" name[21,25] value[27,29]
          childNodes: Text[31,32] value="b"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[18,31]:unexpected-start-tag-implies-end-tag warning[18,31]:adoption-agency-1.3 warning[40,44]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<a href="/x">a<b>
</b></a><b><a href="/y">b</a></b>
```

## prints {"mode":"minify"}: code

```
<a href=/x>a<b>
</b></a><b><a href=/y>b</a></b>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<a href=/x>a<b> </b></a><b><a href=/y>b</a></b>
```

## prints {"mode":"copy"}: code

```
<a href="/x">a<b>
<a href="/y">b</a></b></a>
```
