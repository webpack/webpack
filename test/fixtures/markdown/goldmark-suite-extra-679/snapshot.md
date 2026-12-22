## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:data[0,23] exit:data[0,23] enter:html-text[23,27] exit:html-text[23,27] exit:chunk-text[0,27] exit:paragraph[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,188] enter:chunk-text[29,187] enter:html-text[29,56] exit:html-text[29,56] enter:data[56,72] exit:data[56,72] enter:character-escape[72,74] exit:character-escape[72,74] enter:data[74,105] exit:data[74,105] enter:character-escape[105,107] exit:character-escape[105,107] enter:data[107,113] exit:data[107,113] enter:character-escape[113,115] exit:character-escape[113,115] enter:data[115,124] exit:data[115,124] enter:character-escape[124,126] exit:character-escape[124,126] enter:data[126,179] exit:data[126,179] enter:html-text[179,187] exit:html-text[179,187] exit:chunk-text[29,187] exit:paragraph[29,188] end=188
```

## parses: tree

```
Root[0,188]
  children[0]: Paragraph[0,28]
    children[0]: Text[0,23] value="<a \\r\\nhref='link'>link"
    children[1]: Html[23,27] value="</a>"
  children[1]: Paragraph[29,188]
    children[0]: Html[29,56] value="<video autoplay muted loop>"
    children[1]: Text[56,72] value="\\r\\n<source src="
    children[2]: Text[72,74] value="\""
    children[3]: Text[74,105] value="https://example.com/example.mp4"
    children[4]: Text[105,107] value="\""
    children[5]: Text[107,113] value=" type="
    children[6]: Text[113,115] value="\""
    children[7]: Text[115,124] value="video/mp4"
    children[8]: Text[124,126] value="\""
    children[9]: Text[126,179] value=">\\r\\nYour browser does not support the video tag.\\r\\n"
    children[10]: Html[179,187] value="</video>"
```

## prints {"mode":"beautify"}: code

```
<a \r\nhref='link'>link</a>

<video autoplay muted loop>\r\n<source src=\"https://example.com/example.mp4\" type=\"video/mp4\"\>\\r\\nYour browser does not support the video tag\.\\r\\n</video>

```

## prints {"mode":"copy"}: code

```
<a \r\nhref='link'>link</a>

<video autoplay muted loop>\r\n<source src=\"https://example.com/example.mp4\" type=\"video/mp4\">\r\nYour browser does not support the video tag.\r\n</video>

```
