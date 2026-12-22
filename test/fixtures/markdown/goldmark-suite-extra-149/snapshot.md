## tokenizes: tokens

```
enter:paragraph[0,71] enter:chunk-text[0,70] enter:label-image[0,14] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,4] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,3] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:label-text[2,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[1,4] enter:resource[4,14] enter:resource-destination[5,13] exit:resource-destination[5,13] exit:resource[4,14] exit:label-image[0,14] enter:data[14,15] exit:data[14,15] enter:label-image[15,29] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-link[16,19] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-text[17,18] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:label-text[17,18] enter:label-marker[18,19] exit:label-marker[18,19] exit:label-link[16,19] enter:resource[19,29] enter:resource-destination[20,28] exit:resource-destination[20,28] exit:resource[19,29] exit:label-image[15,29] enter:data[29,30] exit:data[29,30] enter:label-image[30,42] enter:label-marker[30,31] exit:label-marker[30,31] enter:label-link[31,34] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,33] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] exit:label-text[32,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[31,34] enter:resource[34,42] enter:resource-destination[35,41] exit:resource-destination[35,41] exit:resource[34,42] exit:label-image[30,42] enter:data[42,43] exit:data[42,43] enter:label-image[43,55] enter:label-marker[43,44] exit:label-marker[43,44] enter:label-link[44,47] enter:label-marker[44,45] exit:label-marker[44,45] enter:label-text[45,46] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] exit:label-text[45,46] enter:label-marker[46,47] exit:label-marker[46,47] exit:label-link[44,47] enter:resource[47,55] enter:resource-destination[48,54] exit:resource-destination[48,54] exit:resource[47,55] exit:label-image[43,55] enter:data[55,56] exit:data[55,56] enter:label-image[56,69] enter:label-marker[56,57] exit:label-marker[56,57] enter:label-link[57,60] enter:label-marker[57,58] exit:label-marker[57,58] enter:label-text[58,59] enter:chunk-text[58,59] enter:data[58,59] exit:data[58,59] exit:chunk-text[58,59] exit:label-text[58,59] enter:label-marker[59,60] exit:label-marker[59,60] exit:label-link[57,60] enter:resource[60,69] enter:resource-destination[61,68] exit:resource-destination[61,68] exit:resource[60,69] exit:label-image[56,69] enter:data[69,70] exit:data[69,70] exit:chunk-text[0,70] exit:paragraph[0,71] end=71
```

## parses: tree

```
Root[0,71]
  children: Paragraph[0,71]
    children[0]: Image[0,14] url[5,13]
      children: Text[2,3] value="\""
    children[1]: Text[14,15] value="\n"
    children[2]: Image[15,29] url[20,28]
      children: Text[17,18] value="'"
    children[3]: Text[29,30] value="\n"
    children[4]: Image[30,42] url[35,41]
      children: Text[32,33] value="<"
    children[5]: Text[42,43] value="\n"
    children[6]: Image[43,55] url[48,54]
      children: Text[45,46] value=">"
    children[7]: Text[55,56] value="\n"
    children[8]: Image[56,69] url[61,68]
      children: Text[58,59] value="&"
```

## prints {"mode":"beautify"}: code

```
!["](quot.jpg)
!['](apos.jpg)
![<](lt.jpg)
![\>](gt.jpg)
![&](amp.jpg)
```

## prints {"mode":"copy"}: code

```
!["](quot.jpg)
!['](apos.jpg)
![<](lt.jpg)
![>](gt.jpg)
![&](amp.jpg) 

```
