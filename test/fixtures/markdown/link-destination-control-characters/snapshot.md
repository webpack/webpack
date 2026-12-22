## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:link[0,10] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,10] enter:resource-destination[5,8] exit:resource-destination[5,8] exit:resource[3,10] exit:link[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,21] enter:chunk-text[12,20] enter:link[12,20] enter:label-link[12,15] enter:label-marker[12,13] exit:label-marker[12,13] enter:label-text[13,14] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:label-text[13,14] enter:label-marker[14,15] exit:label-marker[14,15] exit:label-link[12,15] enter:resource[15,20] enter:resource-destination[17,18] exit:resource-destination[17,18] exit:resource[15,20] exit:link[12,20] exit:chunk-text[12,20] exit:paragraph[12,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,33] enter:chunk-text[22,32] enter:link[22,32] enter:label-link[22,25] enter:label-marker[22,23] exit:label-marker[22,23] enter:label-text[23,24] enter:chunk-text[23,24] enter:data[23,24] exit:data[23,24] exit:chunk-text[23,24] exit:label-text[23,24] enter:label-marker[24,25] exit:label-marker[24,25] exit:label-link[22,25] enter:resource[25,32] enter:resource-destination[26,31] exit:resource-destination[26,31] exit:resource[25,32] exit:link[22,32] exit:chunk-text[22,32] exit:paragraph[22,33] end=33
```

## parses: tree

```
Root[0,33]
  children[0]: Paragraph[0,11]
    children: Link[0,10] url[5,8]
      children: Text[1,2] value="a"
  children[1]: Paragraph[12,21]
    children: Link[12,20] url[17,18]
      children: Text[13,14] value="a"
  children[2]: Paragraph[22,33]
    children: Link[22,32] url[26,31]
      children: Text[23,24] value="a"
```

## prints {"mode":"beautify"}: code

```
[a](<b\u000bc>)

[a](<\u007f>)

[a](&#10;)
```

## prints {"mode":"copy"}: code

```
[a](<b\u000bc>)

[a](<\u007f>)

[a](&#10;)

```
