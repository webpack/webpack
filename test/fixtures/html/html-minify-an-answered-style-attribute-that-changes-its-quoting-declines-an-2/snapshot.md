## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,28|17,18|28,29]" open[5,32|6,10|30,31]/ close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="svg" svg name[1,4] content[5,32] startTag[0,5] endTag[32,38]
        childNodes: Element[5,32] name="rect" svg name[6,10] content[32,32] startTag[5,32]
          attributes: Attribute[11,29] name="style" value="color: red" name[11,16] value[18,28]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><rect style="color: red"/></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"margin:0 auto"}}}: code

```
<svg><rect style="margin:0 auto"/></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<svg><rect style="color: red"/></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red" svg/foreign-element:"<svg><rect\u00000:0\u0000/></svg>"
```
