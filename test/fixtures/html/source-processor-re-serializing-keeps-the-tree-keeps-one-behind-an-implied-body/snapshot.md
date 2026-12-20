## tokenizes: tokens

```
close[0,7|2,6] comment[7,15|11,12|7,11]<!-- attr[21,26|27,28] open[15,29|16,20] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      attributes: Attribute[21,28] name="class" value="b" name[21,26] value[27,28]
    childNodes[2]: Comment[7,15] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[15,29]:unexpected-start-tag-after-body warning[15,29]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<body class="b"></body><!--x-->
```

## prints {"mode":"minify"}: code

```
<body class=b></body>
```

## prints {"mode":"copy"}: code

```
</body><!--x--><body class=b>
```
