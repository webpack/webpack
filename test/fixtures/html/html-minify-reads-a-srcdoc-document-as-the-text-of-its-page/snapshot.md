## tokenizes: tokens

```
attr[6,13|15,27|14,15|27,28]" open[0,29|1,5] open[29,32|30,31] text[32,41] close[41,45|43,44] text[45,46] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="meta" selfClosing name[1,5] content[29,29] startTag[0,29]
        attributes: Attribute[6,28] name="charset" value="windows-1252" name[6,13] value[15,27]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[29,45] name="p" name[30,31] content[32,41] startTag[29,32] endTag[41,45]
        childNodes: Text[32,41] value="a & b"
      childNodes[1]: Text[45,46] value="\n"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta charset="windows-1252" /><p>a &amp; b</p>

```

## prints {"mode":"minify"}: code

```
<meta charset=windows-1252><p>a & b</p>

```

## prints {"mode":"copy"}: code

```
<meta charset="windows-1252"><p>a &amp; b</p>

```

## prints {"as":"srcdoc","print":"htmlMinify","minimizer":{"asset":"page.html"}}: code

```
<meta charset=windows-1252><p>a & b</p>

```
