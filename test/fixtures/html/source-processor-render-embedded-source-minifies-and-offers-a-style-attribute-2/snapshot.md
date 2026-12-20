## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,38|17,18|38,39]" open[5,41|6,10|39,40]/ close[41,47|43,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="svg" svg name[1,4] content[5,41] startTag[0,5] endTag[41,47]
        childNodes: Element[5,41] name="rect" svg selfClosing name[6,10] content[41,41] startTag[5,41]
          attributes: Attribute[11,39] name="style" value="fill : \"a\"" name[11,16] value[18,38]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><rect style="fill : &quot;a&quot;" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><rect style='fill : "a"'/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg><rect style='fill:"a"'/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><rect style="fill : &quot;a&quot;"/></svg>
```
