## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:label-image[0,38] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,35] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,34] enter:chunk-text[2,34] enter:emphasis[2,9] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[2,9] enter:data[9,10] exit:data[9,10] enter:link[10,34] enter:label-link[10,31] enter:label-marker[10,11] exit:label-marker[10,11] enter:label-text[11,30] enter:chunk-text[11,30] enter:data[11,20] exit:data[11,20] enter:strong[20,26] enter:attention-sequence[20,22] exit:attention-sequence[20,22] enter:chunk-text[22,24] enter:data[22,24] exit:data[22,24] exit:chunk-text[22,24] enter:attention-sequence[24,26] exit:attention-sequence[24,26] exit:strong[20,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[11,30] exit:label-text[11,30] enter:label-marker[30,31] exit:label-marker[30,31] exit:label-link[10,31] enter:resource[31,34] enter:resource-destination[32,33] exit:resource-destination[32,33] exit:resource[31,34] exit:link[10,34] exit:chunk-text[2,34] exit:label-text[2,34] enter:label-marker[34,35] exit:label-marker[34,35] exit:label-link[1,35] enter:resource[35,38] enter:resource-destination[36,37] exit:resource-destination[36,37] exit:resource[35,38] exit:label-image[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children: Paragraph[0,39]
    children: Image[0,38] url[36,37]
      children[0]: Emphasis[2,9]
        children: Text[3,8] value="strip"
      children[1]: Text[9,10] value=" "
      children[2]: Link[10,34] url[32,33]
        children[0]: Text[11,20] value="markdown "
        children[1]: Strong[20,26] underscore
          children: Text[22,24] value="in"
        children[2]: Text[26,30] value=" alt"
```

## prints {"mode":"beautify"}: code

```
![*strip* [markdown __in__ alt](#)](#)
```

## prints {"mode":"copy"}: code

```
![*strip* [markdown __in__ alt](#)](#)

```
