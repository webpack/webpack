## tokenizes: tokens

```
attr[5,10|11,13] open[0,14|1,4] close[14,20|16,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="div" name[1,4] content[14,14] startTag[0,14] endTag[14,20]
        attributes: Attribute[5,13] name="class" value="ie" name[5,10] value[11,13]
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="ie"></div>
```

## prints {"mode":"minify"}: code

```
<div class=ie></div>
```

## prints {"mode":"copy"}: code

```
<div class=ie></div>
```
