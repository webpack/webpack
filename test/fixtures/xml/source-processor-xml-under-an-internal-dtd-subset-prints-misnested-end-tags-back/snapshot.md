## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] close[9,13|11,12] text[13,14] close[14,18|16,17] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,18] name="a" name[1,2] content[3,14] startTag[0,3] endTag[14,18]
    childNodes[0]: Element[3,13] name="b" name[4,5] content[6,9] startTag[3,6] endTag[9,13]
      childNodes: Element[6,9] name="c" name[7,8] content[9,9] startTag[6,9]
    childNodes[1]: Text[13,14] value="x"
```

## prints {"mode":"beautify"}: code

```
<a><b><c></c></b>x</a>
```

## prints {"mode":"minify"}: code

```
<a><b><c/></b>x</a>
```

## prints {"mode":"copy"}: code

```
<a><b><c></b>x</a></z>
```
