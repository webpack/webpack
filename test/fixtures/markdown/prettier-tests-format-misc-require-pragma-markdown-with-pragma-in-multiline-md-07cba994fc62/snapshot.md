## tokenizes: tokens

```
enter:html-flow[0,20] exit:html-flow[0,20] enter:line-ending-blank[20,23] exit:line-ending-blank[20,23] enter:paragraph[23,37] enter:chunk-text[23,36] enter:data[23,36] exit:data[23,36] exit:chunk-text[23,36] exit:paragraph[23,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,52] enter:chunk-text[38,51] enter:data[38,51] exit:data[38,51] exit:chunk-text[38,51] exit:paragraph[38,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,98] enter:chunk-text[53,97] enter:data[53,97] exit:data[53,97] exit:chunk-text[53,97] exit:paragraph[53,98] end=98
```

## parses: tree

```
Root[0,98]
  children[0]: Html[0,20] value="<!--\n  MIT LICENSE \n"
  children[1]: Paragraph[23,37]
    children: Text[25,36] value="bla bla bla"
  children[2]: Paragraph[38,52]
    children: Text[40,51] value="@format\n-->"
  children[3]: Paragraph[53,98]
    children: Text[53,97] value="I     should      be      formatted       !!"
```

## prints {"mode":"beautify"}: code

```
<!--
  MIT LICENSE 

bla bla bla

@format
-->

I     should      be      formatted       !!
```
