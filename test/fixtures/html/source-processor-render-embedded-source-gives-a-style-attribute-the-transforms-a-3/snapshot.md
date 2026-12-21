## tokenizes: tokens

```
open[0,5|1,4] attr[11,16|18,79|17,18|79,80]" open[5,82|6,10|80,81]/ close[82,88|84,87] end=88
```

## parses: tree

```
Document[0,88]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,88] name="svg" svg name[1,4] content[5,82] startTag[0,5] endTag[82,88]
        childNodes: Element[5,82] name="rect" svg selfClosing name[6,10] content[82,82] startTag[5,82]
          attributes: Attribute[11,80] name="style" value="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0" name[11,16] value[18,79]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg
  ><rect
    style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"
  /></svg
>
```

## prints {"mode":"minify"}: code

```
<svg><rect style=padding-top:0;padding-right:0;padding-bottom:0;padding-left:0 /></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg><rect style=padding:0 /></svg>
```

## prints {"mode":"copy"}: code

```
<svg><rect style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"/></svg>
```
