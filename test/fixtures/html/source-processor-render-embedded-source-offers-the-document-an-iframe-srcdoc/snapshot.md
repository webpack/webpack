## tokenizes: tokens

```
attr[8,14|16,46|15,16|46,47]" open[0,48|1,7] close[48,57|50,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="iframe" name[1,7] content[48,48] startTag[0,48] endTag[48,57]
        attributes: Attribute[8,47] name="srcdoc" value="<p>   hello   </p>" name[8,14] value[16,46]
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc="&lt;p&gt;   hello   &lt;/p&gt;"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p>   hello   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<iframe srcdoc="<p>   hello   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc="<p>   hello   </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>   hello   </p>"
```
