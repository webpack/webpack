## tokenizes: tokens

```
attr[8,14|16,28|15,16|28,29]" open[0,30|1,7] close[30,39|32,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="iframe" name[1,7] content[30,30] startTag[0,30] endTag[30,39]
        attributes: Attribute[8,29] name="srcdoc" value="<p>  a  </p>" name[8,14] value[16,28]
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p>  a  </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"empty"}: code

```
<iframe srcdoc></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc="<p>  a  </p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>  a  </p>"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"empty","async":true}}: code

```
<iframe srcdoc></iframe>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<iframe srcdoc="<p>  a  </p>"></iframe>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
html/srcdoc:"<p>  a  </p>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"answerHtml"},"deferEmbeddedSource":{"fixture":"holes"},"deferSrcdoc":false,"check":{"fixture":"collected"}}: code

```
<iframe srcdoc="<p>answered</p>"></iframe>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"answerHtml"},"deferEmbeddedSource":{"fixture":"holes"},"deferSrcdoc":false,"check":{"fixture":"collected"}}: check

```
{"asserted":[[],"<iframe srcdoc=\"<p>answered</p>\"></iframe>"]}
```
