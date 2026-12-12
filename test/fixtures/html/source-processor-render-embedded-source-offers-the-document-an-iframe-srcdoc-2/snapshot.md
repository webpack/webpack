## tokenizes: tokens

```
attr[8,14|16,16|15,16|16,17]" open[0,18|1,7] close[18,27|20,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="iframe" name[1,7] content[18,18] startTag[0,18] endTag[18,27]
        attributes: Attribute[8,17] name="srcdoc" name[8,14] value[16,16]
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc=""></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<iframe srcdoc></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc></iframe>
```
