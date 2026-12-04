## tokenizes: tokens

```
warning[8,9]:unexpected-solidus-in-tag attr[8,14|16,24|15,16|24,25]" open[0,26|1,7] close[26,35|28,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="iframe" name[1,7] content[26,26] startTag[0,26] endTag[26,35]
        attributes: Attribute[8,25] name="srcdoc" value="<p>a</p>" name[8,14] value[16,24]
```

## parses: errors

```
warning[8,9]:unexpected-solidus-in-tag warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe/srcdoc="<p>a</p>"></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"decline"}: code

```
<iframe srcdoc="<p>a"></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc="<p>a"></iframe>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>a</p>"
```
