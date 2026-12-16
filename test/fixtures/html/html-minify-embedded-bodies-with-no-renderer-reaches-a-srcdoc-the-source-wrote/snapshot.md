## tokenizes: tokens

```
open[0,3|1,2] attr[11,17|18,38] open[3,39|4,10] close[39,48|41,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="p" name[1,2] content[3,48] startTag[0,3]
        childNodes: Element[3,48] name="iframe" name[4,10] content[39,39] startTag[3,39] endTag[39,48]
          attributes: Attribute[11,38] name="srcdoc" value="<p>a</p>" name[11,17] value[18,38]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><iframe srcdoc="&lt;p&gt;a&lt;/p&gt;"></iframe></p>
```

## prints {"mode":"minify"}: code

```
<p><iframe srcdoc="<p>a</p>"></iframe>
```

## prints {"mode":"copy"}: code

```
<p><iframe srcdoc=&lt;p&gt;a&lt;/p&gt;></iframe>
```
