## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] attr[24,27|29,35|28,29|35,36]" attr[37,43|45,46|44,45|46,47]" open[16,48|17,23] close[48,57|50,56] close[57,68|59,67] text[68,69] open[69,72|70,71] text[72,73] close[73,77|75,76] end=77
```

## parses: tree

```
Document[0,77]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,77] name="body" name[1,5] content[6,77] startTag[0,6]
      childNodes[0]: Element[6,68] name="noscript" name[7,15] content[16,57] startTag[6,16] endTag[57,68]
        childNodes: Element[16,57] name="iframe" name[17,23] content[48,48] startTag[16,48] endTag[48,57]
          attributes[0]: Attribute[24,36] name="src" value="a.html" name[24,27] value[29,35]
          attributes[1]: Attribute[37,47] name="height" value="0" name[37,43] value[45,46]
      childNodes[1]: Text[68,69] value=" "
      childNodes[2]: Element[69,77] name="p" name[70,71] content[72,73] startTag[69,72] endTag[73,77]
        childNodes: Text[72,73] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body
  ><noscript><iframe src="a.html" height="0"></iframe></noscript> <p>x</p></body
>
```

## prints {"mode":"minify"}: code

```
<body><noscript><iframe src="a.html" height="0"></iframe></noscript> <p>x</body>
```

## prints {"mode":"copy"}: code

```
<body><noscript><iframe src="a.html" height="0"></iframe></noscript> <p>x</p>
```
