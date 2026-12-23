## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:link[0,31] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:data[1,9] exit:data[1,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,31] enter:resource-destination[11,30] exit:resource-destination[11,30] exit:resource[10,31] exit:link[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,65] enter:chunk-text[33,64] enter:link[33,64] enter:label-link[33,43] enter:label-marker[33,34] exit:label-marker[33,34] enter:label-text[34,42] enter:chunk-text[34,42] enter:data[34,42] exit:data[34,42] exit:chunk-text[34,42] exit:label-text[34,42] enter:label-marker[42,43] exit:label-marker[42,43] exit:label-link[33,43] enter:resource[43,64] enter:resource-destination[44,63] exit:resource-destination[44,63] exit:resource[43,64] exit:link[33,64] exit:chunk-text[33,64] exit:paragraph[33,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,96] enter:chunk-text[66,95] enter:link[66,95] enter:label-link[66,76] enter:label-marker[66,67] exit:label-marker[66,67] enter:label-text[67,75] enter:chunk-text[67,75] enter:data[67,75] exit:data[67,75] exit:chunk-text[67,75] exit:label-text[67,75] enter:label-marker[75,76] exit:label-marker[75,76] exit:label-link[66,76] enter:resource[76,95] enter:resource-destination[77,94] exit:resource-destination[77,94] exit:resource[76,95] exit:link[66,95] exit:chunk-text[66,95] exit:paragraph[66,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:paragraph[97,127] enter:chunk-text[97,126] enter:link[97,126] enter:label-link[97,107] enter:label-marker[97,98] exit:label-marker[97,98] enter:label-text[98,106] enter:chunk-text[98,106] enter:data[98,106] exit:data[98,106] exit:chunk-text[98,106] exit:label-text[98,106] enter:label-marker[106,107] exit:label-marker[106,107] exit:label-link[97,107] enter:resource[107,126] enter:resource-destination[108,125] exit:resource-destination[108,125] exit:resource[107,126] exit:link[97,126] exit:chunk-text[97,126] exit:paragraph[97,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,152] enter:chunk-text[128,151] enter:link[128,151] enter:label-link[128,138] enter:label-marker[128,129] exit:label-marker[128,129] enter:label-text[129,137] enter:chunk-text[129,137] enter:data[129,137] exit:data[129,137] exit:chunk-text[129,137] exit:label-text[129,137] enter:label-marker[137,138] exit:label-marker[137,138] exit:label-link[128,138] enter:resource[138,151] enter:resource-destination[139,150] exit:resource-destination[139,150] exit:resource[138,151] exit:link[128,151] exit:chunk-text[128,151] exit:paragraph[128,152] end=152
```

## parses: tree

```
Root[0,152]
  children[0]: Paragraph[0,32]
    children: Link[0,31] url[11,30]
      children: Text[1,9] value="xss link"
  children[1]: Paragraph[33,65]
    children: Link[33,64] url[44,63]
      children: Text[34,42] value="xss link"
  children[2]: Paragraph[66,96]
    children: Link[66,95] url[77,94]
      children: Text[67,75] value="xss link"
  children[3]: Paragraph[97,127]
    children: Link[97,126] url[108,125]
      children: Text[98,106] value="xss link"
  children[4]: Paragraph[128,152]
    children: Link[128,151] url[139,150]
      children: Text[129,137] value="xss link"
```

## prints {"mode":"beautify"}: code

```
[xss link](<javascript:alert(1)>)

[xss link](<JAVASCRIPT:alert(1)>)

[xss link](<vbscript:alert(1)>)

[xss link](<VBSCRIPT:alert(1)>)

[xss link](file:///123)
```

## prints {"mode":"copy"}: code

```
[xss link](javascript:alert(1))

[xss link](JAVASCRIPT:alert(1))

[xss link](vbscript:alert(1))

[xss link](VBSCRIPT:alert(1))

[xss link](file:///123)

```
