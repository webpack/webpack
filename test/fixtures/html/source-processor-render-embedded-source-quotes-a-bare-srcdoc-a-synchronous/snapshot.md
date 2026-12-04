## tokenizes: tokens

```
open[0,3|1,2] attr[11,17|18,28] open[3,29|4,10] close[29,38|31,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="p" name[1,2] content[3,38] startTag[0,3]
        childNodes: Element[3,38] name="iframe" name[4,10] content[29,29] startTag[3,29] endTag[29,38]
          attributes: Attribute[11,28] name="srcdoc" value="<p>a" name[11,17] value[18,28]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p><iframe srcdoc="<p>a"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p a=\"b\">"}}}: code

```
<p><iframe srcdoc='<p a="b">'></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p><iframe srcdoc="<p>a"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>a"
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"html/srcdoc":"<p a=\"b\">"}}}: code

```
<p><iframe srcdoc='<p a="b">'></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p><iframe srcdoc=&lt;p&gt;a></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>a"
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<p><iframe srcdoc=&lt;p&gt;a></iframe>
```
