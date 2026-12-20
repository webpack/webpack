## tokenizes: tokens

```
attr[6,11|13,14|12,13|14,15]" open[0,16|1,5] close[16,23|18,22] comment[23,31|27,28|23,27]<!-- end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,23] name="body" name[1,5] content[16,16] startTag[0,16] endTag[16,23]
      attributes: Attribute[6,15] name="class" value="b" name[6,11] value[13,14]
    childNodes[2]: Comment[23,31] value="x"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body class="b"></body><!--x-->
```

## prints {"mode":"minify"}: code

```
<body class=b></body>
```
