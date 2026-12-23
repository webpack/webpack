## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,5] exit:data[0,5] enter:data[5,7] exit:data[5,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,25] enter:chunk-text[9,24] enter:data[9,10] exit:data[9,10] enter:data[10,14] exit:data[10,14] enter:data[14,15] exit:data[14,15] enter:data[15,16] exit:data[15,16] enter:label-image[16,22] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-link[17,20] enter:label-marker[17,18] exit:label-marker[17,18] enter:label-text[18,19] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] exit:label-text[18,19] enter:label-marker[19,20] exit:label-marker[19,20] exit:label-link[17,20] enter:resource[20,22] enter:resource-destination[21,21] exit:resource-destination[21,21] exit:resource[20,22] exit:label-image[16,22] enter:data[22,24] exit:data[22,24] exit:chunk-text[9,24] exit:paragraph[9,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,1] value="x"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,4] value="|-"
    children[3]: Text[4,5] value="\n"
    children[4]: Text[5,7] value="[|"
  children[1]: Paragraph[9,25]
    children[0]: Text[9,16] value="[[ ]][["
    children[1]: Image[16,22] url[21,21]
      children: Text[18,19] value="|"
    children[2]: Text[22,24] value="]]"
```

## prints {"mode":"beautify"}: code

```
x
|-
[|

[[ ]][[![|](<>)]]
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| x |
| --- |
| [ |

[[ ]][[![|](<>)]]
```

## prints {"mode":"copy"}: code

```
x
|-
[|

[[ ]][[![|]()]]

```
