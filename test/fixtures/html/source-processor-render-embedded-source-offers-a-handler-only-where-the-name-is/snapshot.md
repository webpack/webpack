## tokenizes: tokens

```
attr[5,13|15,21|14,15|21,22]" open[0,23|1,4] text[23,24] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="div" name[1,4] content[23,24] startTag[0,23] endTag[24,30]
        attributes: Attribute[5,22] name="onunload" value="a( 1 )" name[5,13] value[15,21]
        childNodes: Text[23,24] value="x"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div onunload="a( 1 )">x</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<div onunload="a( 1 )">x</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<div onunload="a( 1 )">x</div>
```
