## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:data[0,1] exit:data[0,1] enter:character-escape[1,3] exit:character-escape[1,3] enter:character-escape[3,5] exit:character-escape[3,5] enter:character-escape[5,7] exit:character-escape[5,7] enter:data[7,21] exit:data[7,21] exit:chunk-text[0,21] exit:paragraph[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,38] enter:chunk-text[23,38] enter:data[23,29] exit:data[23,29] enter:data[29,30] exit:data[29,30] enter:character-escape[30,32] exit:character-escape[30,32] enter:character-escape[32,34] exit:character-escape[32,34] enter:character-escape[34,36] exit:character-escape[34,36] enter:data[36,38] exit:data[36,38] exit:chunk-text[23,38] exit:paragraph[23,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Definition[0,22] name="\\[\\+\\]" value="\\[\\+\\]" url[10,21]
  children[1]: Paragraph[23,38]
    children[0]: Text[23,29] value="Link: "
    children[1]: LinkReference[29,37] name="\\[\\+\\]" value="\\[\\+\\]"
      children[0]: Text[30,32] value="["
      children[1]: Text[32,34] value="+"
      children[2]: Text[34,36] value="]"
    children[2]: Text[37,38] value="."
```

## prints {"mode":"beautify"}: code

```
[\[\+\]]: example.com

Link: [\[\+\]].
```
