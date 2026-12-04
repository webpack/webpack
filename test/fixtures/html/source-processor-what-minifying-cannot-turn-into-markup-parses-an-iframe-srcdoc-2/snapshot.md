## tokenizes: tokens

```
attr[8,14|16,38|15,16|38,39]" open[0,40|1,7] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="iframe" name[1,7] content[40,40] startTag[0,40] endTag[40,49]
        attributes: Attribute[8,39] name="srcdoc" value="<p><table></table></p>" name[8,14] value[16,38]
```

## parses: errors

```
warning[0,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p><table></table></p>"></iframe>
```

## prints {"print":"htmlMinify"}: code

```
<iframe srcdoc="<p><table></table><p>"></iframe>
```
