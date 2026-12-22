## tokenizes: tokens

```
attr[6,13|15,26|14,15|26,27]" open[0,28|1,5] text[28,29] attr[34,39|41,42|40,41|42,43]" open[29,45|30,31] warning[45,50]:control-character-reference warning[56,61]:control-character-reference text[45,63] close[63,67|65,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="meta" selfClosing name[1,5] content[28,28] startTag[0,28]
        attributes: Attribute[6,27] name="charset" value="iso-2022-jp" name[6,13] value[15,26]
      childNodes[1]: Text[28,29] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[29,67] name="p" name[30,31] content[45,63] startTag[29,45] endTag[63,67]
        attributes: Attribute[34,43] name="title" value="a" name[34,39] value[41,42]
        childNodes: Text[45,63] value="\u001b$BF|K\\\u001b(B"
      childNodes[1]: Text[67,68] value="\n"
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[45,50]:control-character-reference warning[56,61]:control-character-reference
```

## prints {"mode":"beautify"}: code

```
<meta charset="iso-2022-jp" />
<p title="a">&#27;$BF|K\&#27;(B</p>

```

## prints {"mode":"minify"}: code

```
<meta charset=iso-2022-jp><p title=a>\u001b$BF|K\\\u001b(B</p>

```

## prints {"mode":"copy"}: code

```
<meta charset="iso-2022-jp">
<p   title="a" >&#27;$BF|K\&#27;(B</p>

```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"}}: code

```
<meta charset="iso-2022-jp">
<p   title="a" >&#27;$BF|K\&#27;(B</p>

── warnings
Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from
```
