## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,22|17,21] open[22,29|23,28] text[29,34] close[34,42|36,41] close[42,49|44,48] text[49,50] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="select" name[1,7] content[8,50] startTag[0,8]
        childNodes: Element[8,50] name="option" name[9,15] content[16,50] startTag[8,16]
          childNodes[0]: Element[16,49] name="span" name[17,21] content[22,42] startTag[16,22] endTag[42,49]
            childNodes: Element[22,42] name="style" name[23,28] content[29,34] startTag[22,29] endTag[34,42]
              childNodes: Text[29,34] value="/*a*/"
          childNodes[1]: Text[49,50] value="a"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[50,50]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><option><span><style>/*a*/</style></span>a</option></select>
```

## prints {"mode":"minify"}: code

```
<select><option><span><style>/*a*/</style></span>a</select>
```

## prints {"mode":"copy"}: code

```
<select><option><span><style>/*a*/</style></span>a
```
