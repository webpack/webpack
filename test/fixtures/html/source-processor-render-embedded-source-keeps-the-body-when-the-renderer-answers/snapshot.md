## tokenizes: tokens

```
attr[8,14|16,36|15,16|36,37]" open[0,38|1,7] close[38,47|40,46] open[47,54|48,53] text[54,67] close[67,75|69,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,47] name="iframe" name[1,7] content[38,38] startTag[0,38] endTag[38,47]
        attributes: Attribute[8,37] name="srcdoc" value="<p>x</p>" name[8,14] value[16,36]
      childNodes[1]: Element[47,75] name="style" name[48,53] content[54,67] startTag[47,54] endTag[67,75]
        childNodes: Text[54,67] value=".a{color:red}"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc="&lt;p&gt;x&lt;/p&gt;"></iframe><style>.a{color:red}</style>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<p>x</p>"></iframe><style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<iframe srcdoc="<p>x</p>"></iframe><style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"nothing"}}: code

```
<iframe srcdoc="<p>x</p>"></iframe><style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"number"}}: code

```
<iframe srcdoc="<p>x</p>"></iframe><style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"object"}}: code

```
<iframe srcdoc="<p>x</p>"></iframe><style>.a{color:red}</style>
```
