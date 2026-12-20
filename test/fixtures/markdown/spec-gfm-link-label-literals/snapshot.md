## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:link[0,24] enter:label-link[0,21] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,20] enter:chunk-text[1,20] enter:data[1,20] exit:data[1,20] exit:chunk-text[1,20] exit:label-text[1,20] enter:label-marker[20,21] exit:label-marker[20,21] exit:label-link[0,21] enter:resource[21,24] enter:resource-destination[22,23] exit:resource-destination[22,23] exit:resource[21,24] exit:link[0,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,51] enter:chunk-text[26,50] enter:link[26,50] enter:label-link[26,47] enter:label-marker[26,27] exit:label-marker[26,27] enter:label-text[27,46] enter:chunk-text[27,46] enter:strong[27,46] enter:attention-sequence[27,29] exit:attention-sequence[27,29] enter:chunk-text[29,44] enter:data[29,44] exit:data[29,44] exit:chunk-text[29,44] enter:attention-sequence[44,46] exit:attention-sequence[44,46] exit:strong[27,46] exit:chunk-text[27,46] exit:label-text[27,46] enter:label-marker[46,47] exit:label-marker[46,47] exit:label-link[26,47] enter:resource[47,50] enter:resource-destination[48,49] exit:resource-destination[48,49] exit:resource[47,50] exit:link[26,50] exit:chunk-text[26,50] exit:paragraph[26,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,79] enter:chunk-text[52,78] enter:link[52,78] enter:label-link[52,75] enter:label-marker[52,53] exit:label-marker[52,53] enter:label-text[53,74] enter:chunk-text[53,74] enter:label-image[53,74] enter:label-marker[53,54] exit:label-marker[53,54] enter:label-link[54,71] enter:label-marker[54,55] exit:label-marker[54,55] enter:label-text[55,70] enter:chunk-text[55,70] enter:data[55,70] exit:data[55,70] exit:chunk-text[55,70] exit:label-text[55,70] enter:label-marker[70,71] exit:label-marker[70,71] exit:label-link[54,71] enter:resource[71,74] enter:resource-destination[72,73] exit:resource-destination[72,73] exit:resource[71,74] exit:label-image[53,74] exit:chunk-text[53,74] exit:label-text[53,74] enter:label-marker[74,75] exit:label-marker[74,75] exit:label-link[52,75] enter:resource[75,78] enter:resource-destination[76,77] exit:resource-destination[76,77] exit:resource[75,78] exit:link[52,78] exit:chunk-text[52,78] exit:paragraph[52,79] end=79
```

## parses: tree

```
Root[0,79]
  children[0]: Paragraph[0,25]
    children: Link[0,24] url[22,23]
      children: Text[1,20] value="~~www.example.com~~"
  children[1]: Paragraph[26,51]
    children: Link[26,50] url[48,49]
      children: Strong[27,46]
        children: Text[29,44] value="www.example.com"
  children[2]: Paragraph[52,79]
    children: Link[52,78] url[76,77]
      children: Image[53,74] url[72,73]
        children: Text[55,70] value="www.example.com"
```

## prints {"mode":"beautify"}: code

```
[~~www.example.com~~](d)

[**www.example.com**](d)

[![www.example.com](i)](d)
```

## prints {"mode":"copy"}: code

```
[~~www.example.com~~](d)

[**www.example.com**](d)

[![www.example.com](i)](d)

```
