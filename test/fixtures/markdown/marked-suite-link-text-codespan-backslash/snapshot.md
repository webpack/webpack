## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:link[0,23] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:code-text[1,5] enter:code-text-sequence[1,2] exit:code-text-sequence[1,2] enter:code-text-data[2,4] exit:code-text-data[2,4] enter:code-text-sequence[4,5] exit:code-text-sequence[4,5] exit:code-text[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,23] enter:resource-destination[7,22] exit:resource-destination[7,22] exit:resource[6,23] exit:link[0,23] exit:chunk-text[0,23] exit:paragraph[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,49] enter:chunk-text[25,48] enter:link[25,48] enter:label-link[25,31] enter:label-marker[25,26] exit:label-marker[25,26] enter:label-text[26,30] enter:chunk-text[26,30] enter:code-text[26,30] enter:code-text-sequence[26,27] exit:code-text-sequence[26,27] enter:code-text-data[27,29] exit:code-text-data[27,29] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] exit:code-text[26,30] exit:chunk-text[26,30] exit:label-text[26,30] enter:label-marker[30,31] exit:label-marker[30,31] exit:label-link[25,31] enter:resource[31,48] enter:resource-destination[32,47] exit:resource-destination[32,47] exit:resource[31,48] exit:link[25,48] exit:chunk-text[25,48] exit:paragraph[25,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,80] enter:chunk-text[50,79] enter:label-image[50,79] enter:label-marker[50,51] exit:label-marker[50,51] enter:label-link[51,60] enter:label-marker[51,52] exit:label-marker[51,52] enter:label-text[52,59] enter:chunk-text[52,59] enter:code-text[52,56] enter:code-text-sequence[52,53] exit:code-text-sequence[52,53] enter:code-text-data[53,55] exit:code-text-data[53,55] enter:code-text-sequence[55,56] exit:code-text-sequence[55,56] exit:code-text[52,56] enter:data[56,59] exit:data[56,59] exit:chunk-text[52,59] exit:label-text[52,59] enter:label-marker[59,60] exit:label-marker[59,60] exit:label-link[51,60] enter:resource[60,79] enter:resource-destination[61,78] exit:resource-destination[61,78] exit:resource[60,79] exit:label-image[50,79] exit:chunk-text[50,79] exit:paragraph[50,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Paragraph[0,24]
    children: Link[0,23] url[7,22]
      children: InlineCode[1,5] value="\\]"
  children[1]: Paragraph[25,49]
    children: Link[25,48] url[32,47]
      children: InlineCode[26,30] value="\\["
  children[2]: Paragraph[50,80]
    children: Image[50,79] url[61,78]
      children[0]: InlineCode[52,56] value="\\]"
      children[1]: Text[56,59] value="alt"
```

## prints {"mode":"beautify"}: code

```
[`\]`](https://x.test/)

[`\[`](https://x.test/)

![`\]`alt](https://img.test/)
```

## prints {"mode":"copy"}: code

```
[`\]`](https://x.test/)

[`\[`](https://x.test/)

![`\]`alt](https://img.test/)

```
