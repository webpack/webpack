## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,24|17,23] text[24,27] close[27,36|29,35] text[36,37] open[37,45|38,44] text[45,95] close[95,104|97,103] text[104,105] open[105,113|106,112] text[113,116] close[116,125|118,124] text[125,126] open[126,134|127,133] text[134,137] close[137,146|139,145] text[146,147] end=147
```

## parses: tree

```
Document[0,147]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,36] name="script" name[17,23] content[24,27] startTag[16,24] endTag[27,36]
        childNodes: Text[24,27] value="a()"
      childNodes[1]: Text[36,37] value="\n"
      childNodes[2]: Element[37,104] name="script" name[38,44] content[45,95] startTag[37,45] endTag[95,104]
        childNodes: Text[45,95] value="__WEBPACK_HTML_INLINE__6d61696e__javascript__END__"
      childNodes[3]: Text[104,105] value="\n"
      childNodes[4]: Element[105,125] name="script" name[106,112] content[113,116] startTag[105,113] endTag[116,125]
        childNodes: Text[113,116] value="b()"
      childNodes[5]: Text[125,126] value="\n"
      childNodes[6]: Element[126,146] name="script" name[127,133] content[134,137] startTag[126,134] endTag[137,146]
        childNodes: Text[134,137] value="c()"
      childNodes[7]: Text[146,147] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<script>a()</script>
<script>__WEBPACK_HTML_INLINE__6d61696e__javascript__END__</script>
<script>b()</script>
<script>c()</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><script>a()</script><script>__WEBPACK_HTML_INLINE__6d61696e__javascript__END__</script><script>b()</script><script>c()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<!doctype html><script>a()</script><script>__WEBPACK_HTML_INLINE__6d61696e__javascript__END__</script><script>b()
;c()</script>
```
