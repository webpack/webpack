## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,8] exit:data[0,8] enter:character-escape[8,10] exit:character-escape[8,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,16] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:paragraph[12,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Paragraph[0,11]
    children[0]: Text[0,8] value="[f]: z \""
    children[1]: Text[8,10] value="\""
  children[1]: Paragraph[12,16]
    children: Text[12,15] value="[f]"
```

## prints {"mode":"beautify"}: code

```
[f]: z "\"

[f]
```

## prints {"mode":"copy"}: code

```
[f]: z "\"

[f]

```
