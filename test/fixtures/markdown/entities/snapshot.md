## tokenizes: tokens

```
enter:paragraph[0,47] enter:chunk-text[0,46] enter:data[0,46] exit:data[0,46] exit:chunk-text[0,46] exit:paragraph[0,47] end=47
```

## parses: tree

```
Root[0,47]
  children: Paragraph[0,47]
    children[0]: Text[0,2] value="AT"
    children[1]: Text[2,7] value="&"
    children[2]: Text[7,13] value="T and "
    children[3]: Text[13,17] value="<"
    children[4]: Text[17,20] value="tag"
    children[5]: Text[20,24] value=">"
    children[6]: Text[24,29] value=" and "
    children[7]: Text[29,35] value="ü"
    children[8]: Text[35,40] value=" and "
    children[9]: Text[40,45] value="#"
    children[10]: Text[45,46] value="."
```

## prints {"mode":"minify"}: code

```
AT&amp;T and &lt;tag&gt; and &#xFC; and &#35;.
```

## prints {"mode":"beautify"}: code

```
AT&amp;T and &lt;tag&gt; and &#xFC; and &#35;.
```
