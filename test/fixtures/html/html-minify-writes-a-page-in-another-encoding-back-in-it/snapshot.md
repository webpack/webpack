## tokenizes: tokens

```
attr[6,13|15,24|14,15|24,25]" open[0,26|1,5] text[26,27] comment[27,45|31,42|27,31]<!-- text[45,46] attr[51,56|58,62|57,58|62,63]" open[46,65|47,48] text[65,89] close[89,93|91,92] end=93
```

## parses: tree

```
length 715, sha256 dfd29a1cd6efe2b4
Document[0,93]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="meta" selfClosing name[1,5] content[26,26] startTag[0,26]
   
…
="p" name[47,48] content[65,89] startTag[46,65] endTag[89,93]
        attributes: Attribute[51,63] name="title" value="ú{" name[51,56] value[58,62]
        childNodes: Text[65,89] value="ºÐ & © A"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta charset="shift_jis" />
<!-- a comment -->
<p title="ú{">ºÐ &amp; &copy; &#x41;</p>
```

## prints {"mode":"minify"}: code

```
<meta charset=shift_jis><p title=ú{>ºÐ & © A
```

## prints {"mode":"copy"}: code

```
<meta charset="shift_jis">
<!-- a comment -->
<p   title="ú{" >ºÐ &amp; &copy; &#x41;</p>
```
