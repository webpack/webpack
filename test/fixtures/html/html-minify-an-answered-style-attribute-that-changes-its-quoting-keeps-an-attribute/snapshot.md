## tokenizes: tokens

```
warning[5,6]:unexpected-solidus-in-tag attr[5,10|12,22|11,12|22,23]" open[0,24|1,4] text[24,25] close[25,31|27,30] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="div" name[1,4] content[24,25] startTag[0,24] endTag[25,31]
        attributes: Attribute[5,23] name="style" value="color: red" name[5,10] value[12,22]
        childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[5,6]:unexpected-solidus-in-tag warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div/style="color: red">x</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","print":"processAsync"}: code

```
<div style=color:red>x</div>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<div style=color:red>x</div>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```
