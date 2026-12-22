## tokenizes: tokens

```
attr[6,13|15,24|14,15|24,25]" open[0,26|1,5] text[26,27] attr[32,37|39,40|38,39|40,41]" open[27,43|28,29] text[43,45] close[45,49|47,48] text[49,50] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="meta" selfClosing name[1,5] content[26,26] startTag[0,26]
        attributes: Attribute[6,25] name="charset" value="shift_jis" name[6,13] value[15,24]
      childNodes[1]: Text[26,27] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[27,49] name="p" name[28,29] content[43,45] startTag[27,43] endTag[45,49]
        attributes: Attribute[32,41] name="title" value="a" name[32,37] value[39,40]
        childNodes: Text[43,45] value="日本"
      childNodes[1]: Text[49,50] value="\n"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta charset="shift_jis" />
<p title="a">日本</p>

```

## prints {"mode":"minify"}: code

```
<meta charset=shift_jis><p title=a>日本</p>

```

## prints {"mode":"copy"}: code

```
<meta charset="shift_jis">
<p   title="a" >日本</p>

```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"}}: code

```
<meta charset="shift_jis">
<p   title="a" >日本</p>

── warnings
Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from
```
