## tokenizes: tokens

```
open[0,5|1,4] attr[13,20|22,26|21,22|26,27]" open[5,29|6,12|27,28]/ close[29,35|31,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="svg" svg name[1,4] content[5,29] startTag[0,5] endTag[29,35]
        childNodes: Element[5,29] name="circle" svg selfClosing name[6,12] content[29,29] startTag[5,29]
          attributes: Attribute[13,27] name="onclick" value="f(1)" name[13,20] value[22,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><circle onclick="f(1)" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><circle onclick=f(1) /></svg>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
<svg><circle onclick="f(1)"/></svg>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><circle onclick="f(1)"/></svg>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f(1)" svg/foreign-element:"<svg><circle\u00000:0\u0000/></svg>"
```

## prints {"mode":"copy"}: code

```
<svg><circle onclick="f(1)"/></svg>
```
