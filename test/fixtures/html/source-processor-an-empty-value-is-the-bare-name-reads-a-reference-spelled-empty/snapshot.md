## tokenizes: tokens

```
attr[5,10|12,18|11,12|18,19]" open[0,20|1,4] text[20,21] close[21,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="div" name[1,4] content[20,21] startTag[0,20] endTag[21,27]
        attributes: Attribute[5,19] name="class" value=" " name[5,10] value[12,18]
        childNodes: Text[20,21] value="x"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="&#x20;">x</div>
```

## prints {"mode":"minify"}: code

```
<div class>x</div>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<div>x</div>
```
