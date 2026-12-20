## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] attr[18,23|25,26|24,25|26,27]" open[12,28|13,17] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="div" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="a"
      attributes: Attribute[18,27] name="class" value="x" name[18,23] value[25,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,28]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<body class="x"><div>a</div></body>
```

## prints {"mode":"minify"}: code

```
<body class=x><div>a</div></body>
```

## prints {"mode":"copy"}: code

```
<div>a</div><body class="x">
```
