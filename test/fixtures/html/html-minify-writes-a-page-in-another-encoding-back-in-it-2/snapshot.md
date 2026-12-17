## tokenizes: tokens

```
attr[6,13|15,24|14,15|24,25]" open[0,26|1,5] open[26,34|27,33] text[34,62] close[62,71|64,70] open[71,79|72,78] text[79,93] close[93,102|95,101] end=102
```

## parses: tree

```
length 681, sha256 da7ab7915bd88353
Document[0,102]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,26] name="meta" selfClosing name[1,5] content[26,26] startTag[0,26]
  
…
ldNodes[2]: Element[71,102] name="script" name[72,78] content[79,93] startTag[71,79] endTag[93,102]
        childNodes: Text[79,93] value="var c = \"ºÐ\""
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta
  charset="shift_jis"
/><script>var a = "\u00e9", b = "ú{"</script><script>var c = "ºÐ"</script>
```

## prints {"mode":"minify"}: code

```
<meta charset=shift_jis><script>var a = "\u00e9", b = "ú{"</script><script>var c = "ºÐ"</script>
```

## prints {"mode":"copy"}: code

```
<meta charset="shift_jis"><script>var a = "\u00e9", b = "ú{"</script><script>var c = "ºÐ"</script>
```
