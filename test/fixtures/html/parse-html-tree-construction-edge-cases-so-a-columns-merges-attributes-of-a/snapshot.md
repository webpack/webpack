## tokenizes: tokens

```
attr[6,11|13,14|12,13|14,15]" open[0,16|1,5] attr[22,24|26,27|25,26|27,28]" attr[29,34|36,37|35,36|37,38]" open[16,39|17,21] text[39,40] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,40] name="body" name[1,5] content[16,40] startTag[0,16]
      attributes[0]: Attribute[6,15] name="class" value="a" name[6,11] value[13,14]
      attributes[1]: Attribute[22,28] name="id" value="b" name[22,24] value[26,27]
      childNodes: Text[39,40] value="x"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,39]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<body class="a" id="b">x</body>
```

## prints {"mode":"minify"}: code

```
<body class=a id=b>x</body>
```

## prints {"mode":"copy"}: code

```
<body class="a"><body id="b" class="c">x
```
