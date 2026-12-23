## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:data[9,16] exit:data[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,32] enter:chunk-text[18,31] enter:data[18,21] exit:data[18,21] enter:data[21,25] exit:data[21,25] enter:data[25,28] exit:data[25,28] enter:data[28,31] exit:data[28,31] exit:chunk-text[18,31] exit:paragraph[18,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Definition[0,8] name="i" value="I" url[5,7]
  children[1]: Definition[9,17] name="i" value="ı" url[14,16]
  children[2]: Paragraph[18,32]
    children[0]: LinkReference[18,24] name="i" value="i"
      children: Text[19,20] value="a"
    children[1]: Text[24,25] value=" "
    children[2]: LinkReference[25,31] name="i" value="ı"
      children: Text[26,27] value="b"
```

## prints {"mode":"beautify"}: code

```
[I]: /a

[ı]: /b

[a][i] [b][ı]
```

## prints {"mode":"copy"}: code

```
[I]: /a

[ı]: /b

[a][i] [b][ı]

```
