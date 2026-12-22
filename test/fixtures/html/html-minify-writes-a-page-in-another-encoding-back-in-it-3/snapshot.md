## tokenizes: tokens

```
attr[6,13|15,26|14,15|26,27]" open[0,28|1,5] text[28,29] attr[34,39|41,42|40,41|42,43]" open[29,45|30,31] text[45,61] close[61,65|63,64] end=65
```

## parses: tree

```
length 627, sha256 0c20447b4ece1448
Document[0,65]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="meta" selfClosing name[1,5] content[28,28] startTag[0,28]
   
…
30,31] content[45,61] startTag[29,45] endTag[61,65]
        attributes: Attribute[34,43] name="title" value="a" name[34,39] value[41,42]
        childNodes: Text[45,61] value="\u001b$BF|K\\\u001b(B &"
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta charset="iso-2022-jp" />
<p title="a">\u001b$BF|K\\\u001b(B &amp;</p>
```

## prints {"mode":"minify"}: code

```
<meta charset=iso-2022-jp><p title=a>\u001b$BF|K\\\u001b(B &
```

## prints {"mode":"copy"}: code

```
<meta charset="iso-2022-jp">
<p   title="a" >\u001b$BF|K\\\u001b(B &amp;</p>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"}}: code

```
<meta charset="iso-2022-jp">
<p   title="a" >\u001b$BF|K\\\u001b(B &amp;</p>
── warnings
Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from
```
