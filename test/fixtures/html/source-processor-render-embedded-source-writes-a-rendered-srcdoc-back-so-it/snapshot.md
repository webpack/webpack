## tokenizes: tokens

```
attr[8,14|16,36|15,16|36,37]" open[0,38|1,7] close[38,47|40,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="iframe" name[1,7] content[38,38] startTag[0,38] endTag[38,47]
        attributes: Attribute[8,37] name="srcdoc" value="<p>x</p>" name[8,14] value[16,36]
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc="&lt;p&gt;x&lt;/p&gt;"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p>x</p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html":"<p class=\"a\" data-x='y'>a & b < c > d</p>"}}}: code

```
<iframe srcdoc="<p class=&quot;a&quot; data-x='y'>a & b < c > d</p>"></iframe>
```
