## tokenizes: tokens

```
attr[8,14|16,24|15,16|24,25]" warning[26,27]:unexpected-equals-sign-before-attribute-name attr[26,28|-1,-1] open[0,29|1,7] close[29,38|31,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="iframe" name[1,7] content[29,29] startTag[0,29] endTag[29,38]
        attributes[0]: Attribute[8,25] name="srcdoc" value="<p>a</p>" name[8,14] value[16,24]
        attributes[1]: Attribute[26,28] name="=x" name[26,28]
```

## parses: errors

```
warning[26,27]:unexpected-equals-sign-before-attribute-name warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p>a</p>" =x></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"empty","print":"processAsync"}: code

```
<iframe srcdoc /=x></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc="<p>a" /=x></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>a</p>"
```
