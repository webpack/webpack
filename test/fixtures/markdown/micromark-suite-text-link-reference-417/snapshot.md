## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,40] enter:chunk-text[11,40] enter:data[11,14] exit:data[11,14] enter:data[14,19] exit:data[14,19] enter:data[19,22] exit:data[19,22] enter:data[22,27] exit:data[22,27] enter:data[27,30] exit:data[27,30] enter:data[30,35] exit:data[30,35] enter:data[35,38] exit:data[35,38] enter:data[38,40] exit:data[38,40] exit:chunk-text[11,40] exit:paragraph[11,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Definition[0,10] name="x" value="x" url[5,9]
  children[1]: Paragraph[11,40]
    children[0]: Text[11,31] value="[x][ ], [x][\t], [x]["
    children[1]: Text[31,32] value="\n"
    children[2]: Text[32,35] value="], "
    children[3]: LinkReference[35,40] name="x" value="x"
      children: Text[36,37] value="x"
```

## prints {"mode":"beautify"}: code

```
[x]: /url

[x][ ], [x][	], [x][
], [x][]
```
