## tokenizes: tokens

```
open[0,5|1,4] attr[12,16|18,43|17,18|43,44]' open[5,46|6,11|44,45]/ close[46,52|48,51] attr[55,59|61,86|60,61|86,87]' open[52,88|53,54] text[88,89] close[89,93|91,92] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,52] name="svg" svg name[1,4] content[5,46] startTag[0,5] endTag[46,52]
        childNodes: Element[5,46] name="image" svg selfClosing name[6,11] content[46,46] startTag[5,46]
          attributes: Attribute[12,44] name="href" value="data:application/json,{ }" name[12,16] value[18,43]
      childNodes[1]: Element[52,93] name="a" name[53,54] content[88,89] startTag[52,88] endTag[89,93]
        attributes: Attribute[55,87] name="href" value="data:application/json,{ }" name[55,59] value[61,86]
        childNodes: Text[88,89] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><image href="data:application/json,{ }" /></svg><a
  href="data:application/json,{ }"
  >x</a
>
```

## prints {"mode":"minify"}: code

```
<svg><image href='data:application/json,{ }'/></svg><a href='data:application/json,{ }'>x</a>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<svg><image href='data:application/json,{ }'/></svg><a href='data:application/json,{ }'>x</a>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><image href='data:application/json,{ }'/></svg><a href='data:application/json,{ }'>x</a>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg/foreign-element:"<svg><image href='data:application/json,{ }'/></svg>" json:"{ }"
```

## prints {"mode":"copy"}: code

```
<svg><image href='data:application/json,{ }'/></svg><a href='data:application/json,{ }'>x</a>
```
