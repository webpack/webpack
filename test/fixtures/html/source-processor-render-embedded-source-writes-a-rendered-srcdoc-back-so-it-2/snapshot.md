## tokenizes: tokens

```
attr[8,14|16,67|15,16|67,68]" open[0,69|1,7] close[69,78|71,77] end=78
```

## parses: tree

```
Document[0,78]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,78] name="iframe" name[1,7] content[69,69] startTag[0,69] endTag[69,78]
        attributes: Attribute[8,68] name="srcdoc" value="<p class=\"a\" data-x='y'>a & b < c > d</p>" name[8,14] value[16,67]
```

## parses: errors

```
warning[0,69]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc="<p class=&quot;a&quot; data-x='y'>a & b < c > d</p>"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc='<p class="a" data-x=&#39;y&#39;>a & b < c > d</p>'></iframe>
```
