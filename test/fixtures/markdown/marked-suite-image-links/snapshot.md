## tokenizes: tokens

```
enter:paragraph[0,71] enter:chunk-text[0,70] enter:link[0,70] enter:label-link[0,48] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,47] enter:chunk-text[1,47] enter:label-image[1,47] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,8] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,7] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] exit:label-text[3,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[2,8] enter:resource[8,47] enter:resource-destination[9,38] exit:resource-destination[9,38] enter:resource-title[40,45] exit:resource-title[40,45] exit:resource[8,47] exit:label-image[1,47] exit:chunk-text[1,47] exit:label-text[1,47] enter:label-marker[47,48] exit:label-marker[47,48] exit:label-link[0,48] enter:resource[48,70] enter:resource-destination[49,69] exit:resource-destination[49,69] exit:resource[48,70] exit:link[0,70] exit:chunk-text[0,70] exit:paragraph[0,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,149] enter:chunk-text[72,148] enter:link[72,148] enter:label-link[72,126] enter:label-marker[72,73] exit:label-marker[72,73] enter:label-text[73,125] enter:chunk-text[73,125] enter:label-image[73,125] enter:label-marker[73,74] exit:label-marker[73,74] enter:label-link[74,84] enter:label-marker[74,75] exit:label-marker[74,75] enter:label-text[75,83] enter:chunk-text[75,83] enter:character-escape[75,77] exit:character-escape[75,77] enter:data[77,81] exit:data[77,81] enter:character-escape[81,83] exit:character-escape[81,83] exit:chunk-text[75,83] exit:label-text[75,83] enter:label-marker[83,84] exit:label-marker[83,84] exit:label-link[74,84] enter:resource[84,125] enter:resource-destination[85,114] exit:resource-destination[85,114] enter:resource-title[116,123] exit:resource-title[116,123] exit:resource[84,125] exit:label-image[73,125] exit:chunk-text[73,125] exit:label-text[73,125] enter:label-marker[125,126] exit:label-marker[125,126] exit:label-link[72,126] enter:resource[126,148] enter:resource-destination[127,147] exit:resource-destination[127,147] exit:resource[126,148] exit:link[72,148] exit:chunk-text[72,148] exit:paragraph[72,149] end=149
```

## parses: tree

```
Root[0,149]
  children[0]: Paragraph[0,71]
    children: Link[0,70] url[49,69]
      children: Image[1,47] url[9,38] title[40,45]
        children: Text[3,7] value="test"
  children[1]: Paragraph[72,149]
    children: Link[72,148] url[127,147]
      children: Image[73,125] url[85,114] title[116,123]
        children[0]: Text[75,77] value="["
        children[1]: Text[77,81] value="test"
        children[2]: Text[81,83] value="]"
```

## prints {"mode":"beautify"}: code

```
[![test](https://example.com/image.jpg "title")](https://example.com/)

[![\[test\]](https://example.com/image.jpg "[title]")](https://example.com/)
```

## prints {"mode":"copy"}: code

```
[![test](https://example.com/image.jpg "title")](https://example.com/)

[![\[test\]](https://example.com/image.jpg "[title]")](https://example.com/)

```
