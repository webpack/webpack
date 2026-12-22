## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,37] enter:label-image[0,37] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,27] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,26] enter:chunk-text[2,26] enter:data[2,7] exit:data[2,7] enter:html-text[7,13] exit:html-text[7,13] enter:data[13,14] exit:data[13,14] enter:link[14,26] enter:label-link[14,20] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-text[15,19] enter:chunk-text[15,19] enter:data[15,19] exit:data[15,19] exit:chunk-text[15,19] exit:label-text[15,19] enter:label-marker[19,20] exit:label-marker[19,20] exit:label-link[14,20] enter:resource[20,26] enter:resource-destination[21,25] exit:resource-destination[21,25] exit:resource[20,26] exit:link[14,26] exit:chunk-text[2,26] exit:label-text[2,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[1,27] enter:resource[27,37] enter:resource-destination[28,36] exit:resource-destination[28,36] exit:resource[27,37] exit:label-image[0,37] exit:chunk-text[0,37] exit:paragraph[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: Paragraph[0,38]
    children: Image[0,37] url[28,36]
      children[0]: Text[2,7] value="asdf "
      children[1]: Html[7,13] value="<asdf>"
      children[2]: Text[13,14] value=" "
      children[3]: Link[14,26] url[21,25]
        children: Text[15,19] value="asdf"
```

## prints {"mode":"beautify"}: code

```
![asdf <asdf> [asdf](asdf)](asdf.gif)

```
