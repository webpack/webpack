## tokenizes: tokens

```
comment[0,13|4,10|0,4]<!-- attr[21,27|29,52|28,29|52,53]" open[13,54|14,20] close[54,63|56,62] end=63
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,13] value="! top "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[13,63] name="iframe" name[14,20] content[54,54] startTag[13,54] endTag[54,63]
        attributes: Attribute[21,53] name="srcdoc" value="<!--! inner --><p>x</p>" name[21,27] value[29,52]
```

## parses: errors

```
warning[13,54]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<!--! inner --><p>x</p>"></iframe>
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"all"}: code

```
<iframe srcdoc="<!--! inner --><p>x"></iframe>
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"all"}: minimizer

```
{"extractedComments":["<!--! top -->"]}
```
