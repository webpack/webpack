## tokenizes: tokens

```
open[0,5|1,4] attr[13,20|22,28|21,22|28,29]" open[5,31|6,12|29,30]/ close[31,37|33,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="svg" svg name[1,4] content[5,31] startTag[0,5] endTag[31,37]
        childNodes: Element[5,31] name="circle" svg selfClosing name[6,12] content[31,31] startTag[5,31]
          attributes: Attribute[13,29] name="onclick" value="f( 1 )" name[13,20] value[22,28]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><circle onclick="f( 1 )" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><circle onclick="f( 1 )"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<svg><circle onclick="f( 1 )"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><circle onclick="f( 1 )"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( 1 )" svg/foreign-element:"<svg><circle onclick=\"f( 1 )\"/></svg>"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/event-handler":"f(1)","svg/foreign-element":"<svg><circle\u00000:0\u0000/></svg>"},"async":true}}: code

```
<svg><circle onclick="f(1)"/></svg>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><circle onclick="f( 1 )"/></svg>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"f( 1 )" svg/foreign-element:"<svg><circle\u00000:0\u0000/></svg>"
```

## prints {"mode":"copy"}: code

```
<svg><circle onclick="f( 1 )"/></svg>
```
