## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:label-image[0,34] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,23] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,22] enter:chunk-text[2,22] enter:data[2,7] exit:data[2,7] enter:html-text[7,17] exit:html-text[7,17] enter:data[17,22] exit:data[17,22] exit:chunk-text[2,22] exit:label-text[2,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[1,23] enter:resource[23,34] enter:resource-destination[24,33] exit:resource-destination[24,33] exit:resource[23,34] exit:label-image[0,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children: Image[0,34] url[24,33]
      children[0]: Text[2,7] value="text "
      children[1]: Html[7,17] value="<textarea>"
      children[2]: Text[17,22] value=" text"
```

## prints {"mode":"beautify"}: code

```
![text <textarea> text](image.png)

```
