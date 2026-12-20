## tokenizes: tokens

```
open[0,3|1,2] attr[11,17|19,29|18,19|29,30]" open[3,31|4,10] close[31,40|33,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="p" name[1,2] content[3,40] startTag[0,3]
        childNodes: Element[3,40] name="iframe" name[4,10] content[31,31] startTag[3,31] endTag[31,40]
          attributes: Attribute[11,30] name="srcdoc" value="<p>a" name[11,17] value[19,29]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><iframe srcdoc="&lt;p&gt;a"></iframe></p>
```

## prints {"mode":"minify"}: code

```
<p><iframe srcdoc="<p>a"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p a=\"b\">"}}}: code

```
<p><iframe srcdoc='<p a="b">'></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: code

```
<p><iframe srcdoc="&lt;p&gt;a"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers","print":"processAsync"}: offers

```
html/srcdoc:"<p>a"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p a='b'>"}}}: code

```
<p><iframe srcdoc="<p a='b'>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p a='b' c=\"d\">"}}}: code

```
<p><iframe srcdoc="<p a='b' c=&quot;d&quot;>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p>b"}}}: code

```
<p><iframe srcdoc="<p>b"></iframe>
```

## prints {"mode":"copy"}: code

```
<p><iframe srcdoc="&lt;p&gt;a"></iframe>
```
