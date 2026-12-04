## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|17,26] open[5,29|6,10|27,28]/ close[29,35|31,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="svg" svg name[1,4] content[5,29] startTag[0,5] endTag[29,35]
        childNodes: Element[5,29] name="rect" svg name[6,10] content[29,29] startTag[5,29]
          attributes: Attribute[11,26] name="style" value="color:red" name[11,16] value[17,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><rect style=color:red /></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"margin:0 auto"}}}: code

```
<svg><rect style=color:red /></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<svg><rect style=color:red /></svg>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:red" svg/foreign-element:"<svg><rect\u00000:0\u0000 /></svg>"
```
