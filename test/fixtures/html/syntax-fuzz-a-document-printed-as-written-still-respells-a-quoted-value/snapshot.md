## tokenizes: tokens

```
open[0,8|1,7] open[8,14|9,13] close[14,23|16,22] warning[25,26]:missing-end-tag-name attr[30,31|33,34|32,33|34,35]" open[26,36|27,29] open[36,40|37,39] open[40,51|41,50] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,23] name="nextid" name[1,7] content[8,14] startTag[0,8] endTag[14,23]
        childNodes: Element[8,23] name="nobr" name[9,13] content[14,23] startTag[8,14]
      childNodes[1]: Element[26,36] name="h6" name[27,29] content[36,36] startTag[26,36]
        attributes: Attribute[30,35] name="a" value="a" name[30,31] value[33,34]
      childNodes[2]: Element[36,52] name="h6" name[37,39] content[40,52] startTag[36,40]
        childNodes: Element[40,52] name="plaintext" name[41,50] content[51,52] startTag[40,51]
          childNodes: Element[0,0] name="nobr"
            childNodes: Text[51,52] value="\f"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[14,23]:unexpected-end-tag warning[25,26]:missing-end-tag-name warning[36,40]:unexpected-start-tag warning[52,52]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<nextid><nobr></nextid></><h6 a="a"><h6><plaintext>\f
```

## prints {"mode":"minify"}: code

```
<nextid><NOBR></nextid></><h6
a=a><h6><plaintext>\f
```

## prints {"mode":"copy"}: code

```
<nextid><NOBR></nextid></><h6
a="a"><h6><plaintext>\f
```
