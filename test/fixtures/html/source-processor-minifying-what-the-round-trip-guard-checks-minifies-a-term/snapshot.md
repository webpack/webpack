## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] text[9,10] open[10,15|11,14] text[15,16] open[16,20|17,19] text[20,21] close[21,27|23,26] text[27,28] close[28,33|30,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="dl" name[1,3] content[4,28] startTag[0,4] endTag[28,33]
        childNodes[0]: Text[4,5] value="\n"
        childNodes[1]: Element[5,16] name="dt" name[6,8] content[9,16] startTag[5,9]
          childNodes[0]: Text[9,10] value="a"
          childNodes[1]: Element[10,16] name="div" name[11,14] content[15,16] startTag[10,15]
            childNodes: Text[15,16] value="\n"
        childNodes[2]: Element[16,28] name="dt" name[17,19] content[20,28] startTag[16,20]
          childNodes: Text[20,28] value="b\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[16,20]:end-tag-too-early warning[21,27]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<dl>
<dt>a<div>
</div></dt><dt>b
</dt></dl>
```

## prints {"mode":"minify"}: code

```
<dl>
<dt>a<div>
</div><dt>b
</dt></dl>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<dl><dt>a<dt>b</dt></dl>
```

## prints {"mode":"copy"}: code

```
<dl>
<dt>a<div>
<dt>b</div>
</dl>
```
