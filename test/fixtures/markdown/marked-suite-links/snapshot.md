## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,6] exit:data[0,6] enter:data[6,19] exit:data[6,19] enter:data[19,22] exit:data[19,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,115] enter:chunk-text[24,114] enter:link[24,52] enter:label-link[24,29] enter:label-marker[24,25] exit:label-marker[24,25] enter:label-text[25,28] enter:chunk-text[25,28] enter:data[25,28] exit:data[25,28] exit:chunk-text[25,28] exit:label-text[25,28] enter:label-marker[28,29] exit:label-marker[28,29] exit:label-link[24,29] enter:resource[29,52] enter:resource-destination[30,51] exit:resource-destination[30,51] exit:resource[29,52] exit:link[24,52] enter:data[52,54] exit:data[52,54] enter:link[54,82] enter:label-link[54,59] enter:label-marker[54,55] exit:label-marker[54,55] enter:label-text[55,58] enter:chunk-text[55,58] enter:data[55,58] exit:data[55,58] exit:chunk-text[55,58] exit:label-text[55,58] enter:label-marker[58,59] exit:label-marker[58,59] exit:label-link[54,59] enter:resource[59,82] enter:resource-destination[60,81] exit:resource-destination[60,81] exit:resource[59,82] exit:link[54,82] enter:data[82,84] exit:data[82,84] enter:link[84,114] enter:label-link[84,91] enter:label-marker[84,85] exit:label-marker[84,85] enter:label-text[85,90] enter:chunk-text[85,90] enter:data[85,90] exit:data[85,90] exit:chunk-text[85,90] exit:label-text[85,90] enter:label-marker[90,91] exit:label-marker[90,91] exit:label-link[84,91] enter:resource[91,114] enter:resource-destination[92,113] exit:resource-destination[92,113] exit:resource[91,114] exit:link[84,114] exit:chunk-text[24,114] exit:paragraph[24,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,152] enter:chunk-text[116,151] enter:data[116,151] exit:data[116,151] exit:chunk-text[116,151] exit:paragraph[116,152] end=152
```

## parses: tree

```
Root[0,152]
  children[0]: Paragraph[0,23]
    children[0]: Text[0,6] value="Link: "
    children[1]: LinkReference[6,21] name="constructor" value="constructor"
      children: Text[7,18] value="constructor"
    children[2]: Text[21,22] value="."
  children[1]: Paragraph[24,115]
    children[0]: Link[24,52] url[30,51]
      children: Text[25,28] value="One"
    children[1]: Text[52,54] value=" ("
    children[2]: Link[54,82] url[60,81]
      children: Text[55,58] value="Two"
    children[3]: Text[82,84] value=") "
    children[4]: Link[84,114] url[92,113]
      children: Text[85,90] value="Three"
  children[2]: Definition[116,152] name="constructor" value="constructor" url[131,151]
```

## prints {"mode":"beautify"}: code

```
Link: [constructor][].

[One](https://example.com/1) ([Two](https://example.com/2)) [Three](https://example.com/3)

[constructor]: https://example.org/
```

## prints {"mode":"copy"}: code

```
Link: [constructor][].

[One](https://example.com/1) ([Two](https://example.com/2)) [Three](https://example.com/3)

[constructor]: https://example.org/

```
