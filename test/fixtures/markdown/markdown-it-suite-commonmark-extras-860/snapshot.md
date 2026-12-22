## tokenizes: tokens

```
enter:paragraph[0,84] enter:chunk-text[0,83] enter:data[0,33] exit:data[0,33] enter:label-image[33,83] enter:label-marker[33,34] exit:label-marker[33,34] enter:label-link[34,46] enter:label-marker[34,35] exit:label-marker[34,35] enter:label-text[35,45] enter:chunk-text[35,45] enter:data[35,45] exit:data[35,45] exit:chunk-text[35,45] exit:label-text[35,45] enter:label-marker[45,46] exit:label-marker[45,46] exit:label-link[34,46] enter:resource[46,83] enter:resource-destination[47,82] exit:resource-destination[47,82] exit:resource[46,83] exit:label-image[33,83] exit:chunk-text[0,83] exit:paragraph[0,84] end=84
```

## parses: tree

```
Root[0,84]
  children: Paragraph[0,84]
    children[0]: Text[0,33] value="There is a newline in this image "
    children[1]: Image[33,83] url[47,82]
      children[0]: Text[35,39] value="here"
      children[1]: Text[39,40] value="\n"
      children[2]: Text[40,45] value="it is"
```

## prints {"mode":"beautify"}: code

```
There is a newline in this image ![here
it is](https://github.com/executablebooks/)
```

## prints {"mode":"copy"}: code

```
There is a newline in this image ![here
it is](https://github.com/executablebooks/)

```
