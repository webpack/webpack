## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:paragraph[3,6] enter:chunk-text[3,5] enter:character-escape[3,5] exit:character-escape[3,5] exit:chunk-text[3,5] exit:paragraph[3,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,11] enter:chunk-text[7,10] enter:character-escape[7,9] exit:character-escape[7,9] enter:data[9,10] exit:data[9,10] exit:chunk-text[7,10] exit:paragraph[7,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,17] enter:chunk-text[12,16] enter:character-escape[12,14] exit:character-escape[12,14] enter:character-escape[14,16] exit:character-escape[14,16] exit:chunk-text[12,16] exit:paragraph[12,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="$"
  children[1]: Paragraph[3,6]
    children: Text[3,5] value="$"
  children[2]: Paragraph[7,11]
    children[0]: Text[7,9] value="\\"
    children[1]: Text[9,10] value="$"
  children[3]: Paragraph[12,17]
    children[0]: Text[12,14] value="\\"
    children[1]: Text[14,16] value="$"
```

## prints {"mode":"beautify"}: code

```
$

\$

\\$

\\\$
```

## prints {"mode":"copy"}: code

```
$

\$

\\$

\\\$

```
