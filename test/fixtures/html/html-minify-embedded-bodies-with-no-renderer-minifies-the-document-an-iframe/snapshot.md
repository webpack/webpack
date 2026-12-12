## tokenizes: tokens

```
open[0,3|1,2] attr[11,17|19,55|18,19|55,56]" open[3,57|4,10] close[57,66|59,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,66] name="p" name[1,2] content[3,66] startTag[0,3]
        childNodes: Element[3,66] name="iframe" name[4,10] content[57,57] startTag[3,57] endTag[57,66]
          attributes: Attribute[11,56] name="srcdoc" value="<!-- x --><p>a</p>" name[11,17] value[19,55]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><iframe srcdoc="&lt;!-- x --&gt;&lt;p&gt;a&lt;/p&gt;"></iframe></p>
```

## prints {"mode":"minify"}: code

```
<p><iframe srcdoc="<!-- x --><p>a</p>"></iframe>
```

## prints {"mode":"copy"}: code

```
<p><iframe srcdoc="&lt;!-- x --&gt;&lt;p&gt;a&lt;/p&gt;"></iframe>
```
