## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" open[0,23|1,4] attr[29,34|36,46|35,36|46,47]" open[23,49|24,28|47,48]/ close[49,55|51,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,55] name="svg" svg name[1,4] content[23,49] startTag[0,23] endTag[49,55]
        attributes: Attribute[5,22] name="viewBox" value="0 0 2 2" name[5,12] value[14,21]
        childNodes: Element[23,49] name="rect" svg selfClosing name[24,28] content[49,49] startTag[23,49]
          attributes: Attribute[29,47] name="style" value="fill : red" name[29,34] value[36,46]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 2 2"><rect style="fill : red" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 2 2"><rect style="fill : red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<svg viewBox="0 0 2 2"><rect style="fill : red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg viewBox="0 0 2 2"><rect style="fill : red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"fill : red" svg/foreign-element:"<svg viewBox=\"0 0 2 2\"><rect style=\"fill : red\"/></svg>"
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 2 2"><rect style="fill : red"/></svg>
```
