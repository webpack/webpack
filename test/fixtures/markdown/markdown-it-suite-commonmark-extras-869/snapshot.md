## tokenizes: tokens

```
enter:paragraph[0,85] enter:chunk-text[0,84] enter:data[0,33] exit:data[0,33] enter:label-image[33,84] enter:label-marker[33,34] exit:label-marker[33,34] enter:label-link[34,47] enter:label-marker[34,35] exit:label-marker[34,35] enter:label-text[35,46] enter:chunk-text[35,46] enter:data[35,39] exit:data[35,39] enter:hard-break-escape[39,41] exit:hard-break-escape[39,41] enter:data[41,46] exit:data[41,46] exit:chunk-text[35,46] exit:label-text[35,46] enter:label-marker[46,47] exit:label-marker[46,47] exit:label-link[34,47] enter:resource[47,84] enter:resource-destination[48,83] exit:resource-destination[48,83] exit:resource[47,84] exit:label-image[33,84] exit:chunk-text[0,84] exit:paragraph[0,85] end=85
```

## parses: tree

```
Root[0,85]
  children: Paragraph[0,85]
    children[0]: Text[0,33] value="There is a newline in this image "
    children[1]: Image[33,84] url[48,83]
      children[0]: Text[35,39] value="here"
      children[1]: Break[39,41]
      children[2]: Text[41,46] value="it is"
```

## prints {"mode":"beautify"}: code

```
There is a newline in this image ![here\
it is](https://github.com/executablebooks/)
```

## prints {"mode":"copy"}: code

```
There is a newline in this image ![here\
it is](https://github.com/executablebooks/)

```
