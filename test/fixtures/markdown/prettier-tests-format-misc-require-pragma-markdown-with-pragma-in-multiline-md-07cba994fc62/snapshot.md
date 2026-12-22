## tokenizes: tokens

```
enter:html-flow[0,52] exit:html-flow[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,98] enter:chunk-text[53,97] enter:data[53,97] exit:data[53,97] exit:chunk-text[53,97] exit:paragraph[53,98] end=98
```

## parses: tree

```
Root[0,98]
  children[0]: Html[0,52] value="<!--\n  MIT LICENSE \n  \n  bla bla bla\n\n  @format\n-->\n"
  children[1]: Paragraph[53,98]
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
