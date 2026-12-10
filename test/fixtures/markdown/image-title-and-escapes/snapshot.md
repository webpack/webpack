## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:label-image[0,25] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,6] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,5] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:label-text[2,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[1,6] enter:resource[6,25] enter:resource-destination[7,16] exit:resource-destination[7,16] enter:resource-title[18,23] exit:resource-title[18,23] exit:resource[6,25] exit:label-image[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,47] enter:chunk-text[27,46] enter:character-escape[27,29] exit:character-escape[27,29] enter:data[29,35] exit:data[29,35] enter:character-escape[35,37] exit:character-escape[35,37] enter:data[37,42] exit:data[37,42] enter:emphasis[42,46] enter:attention-sequence[42,43] exit:attention-sequence[42,43] enter:chunk-text[43,45] enter:data[43,45] exit:data[43,45] exit:chunk-text[43,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[42,46] exit:chunk-text[27,46] exit:paragraph[27,47] end=47
```

## parses: tree

```
Root[0,47]
  children[0]: Paragraph[0,26]
    children: Image[0,25] url[7,16] title[18,23]
      children: Text[2,5] value="alt"
  children[1]: Paragraph[27,47]
    children[0]: Text[27,29] value="*"
    children[1]: Text[29,35] value="not em"
    children[2]: Text[35,37] value="*"
    children[3]: Text[37,42] value=" and "
    children[4]: Emphasis[42,46] underscore
      children: Text[43,45] value="em"
```

## prints {"mode":"minify"}: code

```
![alt](./img.png "Title")

\*not em\* and _em_
```

## prints {"mode":"beautify"}: code

```
![alt](./img.png "Title")

\*not em\* and _em_
```
