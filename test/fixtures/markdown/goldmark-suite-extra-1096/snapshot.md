## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:link[0,12] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,12] enter:resource-destination[4,11] exit:resource-destination[4,11] exit:resource[3,12] exit:link[0,12] enter:data[12,13] exit:data[12,13] enter:link[13,23] enter:label-link[13,16] enter:label-marker[13,14] exit:label-marker[13,14] enter:label-text[14,15] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:label-text[14,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[13,16] enter:resource[16,23] enter:resource-destination[17,22] exit:resource-destination[17,22] exit:resource[16,23] exit:link[13,23] enter:data[23,24] exit:data[23,24] enter:link[24,35] enter:label-link[24,27] enter:label-marker[24,25] exit:label-marker[24,25] enter:label-text[25,26] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:label-text[25,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[24,27] enter:resource[27,35] enter:resource-destination[28,34] exit:resource-destination[28,34] exit:resource[27,35] exit:link[24,35] exit:chunk-text[0,35] exit:paragraph[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Paragraph[0,36]
    children[0]: Link[0,12] url[4,11]
      children: Text[1,2] value="a"
    children[1]: Text[12,13] value=" "
    children[2]: Link[13,23] url[17,22]
      children: Text[14,15] value="b"
    children[3]: Text[23,24] value=" "
    children[4]: Link[24,35] url[28,34]
      children: Text[25,26] value="c"
```

## prints {"mode":"beautify"}: code

```
[a](/50%off) [b](/100%) [c](/a%41b)
```

## prints {"mode":"copy"}: code

```
[a](/50%off) [b](/100%) [c](/a%41b)

```
