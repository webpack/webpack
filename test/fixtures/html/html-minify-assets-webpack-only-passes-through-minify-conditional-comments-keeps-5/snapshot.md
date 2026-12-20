## tokenizes: tokens

```
attr[5,10|12,14|11,12|14,15]" open[0,16|1,4] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="div" name[1,4] content[16,16] startTag[0,16]
        attributes: Attribute[5,15] name="class" value="ie" name[5,10] value[12,14]
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,16]:expected-closing-tag-but-got-eof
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
<div class="ie">
```
