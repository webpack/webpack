## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:data[9,16] exit:data[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,23] enter:chunk-text[18,22] enter:html-text[18,21] exit:html-text[18,21] enter:data[21,22] exit:data[21,22] exit:chunk-text[18,22] exit:paragraph[18,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="<pre x>"
  children[1]: Paragraph[9,17]
    children: Text[9,16] value="<div x>"
  children[2]: Paragraph[18,23]
    children[0]: Html[18,21] value="<b>"
    children[1]: Text[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
<pre x>

<div x>

<b> 

```
