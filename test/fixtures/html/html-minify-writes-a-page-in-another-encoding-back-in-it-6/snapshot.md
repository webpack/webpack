## tokenizes: tokens

```
attr[6,13|15,25|14,15|25,26]" open[0,27|1,5] text[27,28] attr[33,38|40,41|39,40|41,42]" open[28,44|29,30] text[44,48] close[48,52|50,51] open[52,60|53,59] warning[69,70]:unexpected-null-character text[60,71] close[71,80|73,79] end=80
```

## parses: tree

```
length 771, sha256 d9a71547ea5ec102
Document[0,80]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="meta" selfClosing name[1,5] content[27,27] startTag[0,27]
   
…
   childNodes: Text[44,48] value="café"
      childNodes[1]: Element[52,80] name="script" name[53,59] content[60,71] startTag[52,60] endTag[71,80]
        childNodes: Text[60,71] value="var a = \"�\""
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag warning[69,70]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<meta charset="iso-8859-1" />
<p title="a">café</p><script>var a = "�"</script>
```

## prints {"mode":"minify"}: code

```
<meta charset=iso-8859-1><p title=a>café</p><script>var a = "�"</script>
```

## prints {"mode":"copy"}: code

```
<meta charset="iso-8859-1">
<p   title="a" >café</p><script>var a = "\u0000"</script>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"page.html"}}: code

```
<meta charset="iso-8859-1">
<p   title="a" >café</p><script>var a = "\u0000"</script>
── warnings
Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from
```
