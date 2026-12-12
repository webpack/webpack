## tokenizes: tokens

```
attr[5,6|8,15|7,8|15,16]" attr[17,18|20,27|19,20|27,28]' open[0,29|1,4] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[29,29] startTag[0,29]
        attributes[0]: Attribute[5,16] name="a" value="x&y" name[5,6] value[8,15]
        attributes[1]: Attribute[17,28] name="b" value="x&y" name[17,18] value[20,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div a="x&amp;y" b='x&amp;y'></div>
```

## prints {"mode":"minify"}: code

```
<div a=x&y b=x&y></div>
```

## prints {"mode":"copy"}: code

```
<div a="x&amp;y" b='x&amp;y'>
```
