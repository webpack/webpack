## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:html-text[0,4] exit:html-text[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,12] enter:chunk-text[6,11] enter:data[6,7] exit:data[6,7] enter:character-escape[7,9] exit:character-escape[7,9] enter:data[9,11] exit:data[9,11] exit:chunk-text[6,11] exit:paragraph[6,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: Paragraph[0,5]
    children: Html[0,4] value="<!p>"
  children[1]: Paragraph[6,12]
    children[0]: Text[6,7] value="<"
    children[1]: Text[7,9] value="!"
    children[2]: Text[9,11] value="p>"
```

## prints {"mode":"beautify"}: code

```
<!p>

<\!p>

```
