## tokenizes: tokens

```
attr[6,11|13,14|12,13|14,15]" open[0,16|1,5] text[16,17] open[17,27|18,26] open[27,30|28,29] text[30,31] close[31,35|33,34] text[35,36] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,36] name="body" name[1,5] content[16,36] startTag[0,16]
      attributes: Attribute[6,15] name="class" value="x" name[6,11] value[13,14]
      childNodes[0]: Text[16,17] value="X"
      childNodes[1]: Element[27,35] name="p" name[28,29] content[30,31] startTag[27,30] endTag[31,35]
        childNodes: Text[30,31] value="y"
      childNodes[2]: Text[35,36] value="\n"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[17,27]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<body class="x">X<p>y</p>
</body>
```

## prints {"mode":"minify"}: code

```
<body class=x>X<p>y</p>
</body>
```

## prints {"mode":"copy"}: code

```
<body class="x">X<frameset><p>y</p>

```

## parses {"options":{"fragmentContext":"svg desc"}}: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Text[16,17] value="X"
    childNodes[1]: Element[27,35] name="p" name[28,29] content[30,31] startTag[27,30] endTag[31,35]
      childNodes: Text[30,31] value="y"
    childNodes[2]: Text[35,36] value="\n"
```

## parses {"options":{"fragmentContext":"svg desc"}}: errors

```
warning[0,16]:unexpected-start-tag warning[17,27]:unexpected-start-tag
```
