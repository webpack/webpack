## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:link[0,13] enter:label-link[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,6] enter:chunk-text[1,6] enter:character-escape[1,3] exit:character-escape[1,3] enter:data[3,4] exit:data[3,4] enter:character-escape[4,6] exit:character-escape[4,6] exit:chunk-text[1,6] exit:label-text[1,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[0,7] enter:resource[7,13] enter:resource-destination[8,12] exit:resource-destination[8,12] exit:resource[7,13] exit:link[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children: Link[0,13] url[8,12]
      children[0]: Text[1,3] value="["
      children[1]: Text[3,4] value="x"
      children[2]: Text[4,6] value="]"
```

## prints {"mode":"minify"}: code

```
[\[x\]](/url)
```

## prints {"mode":"beautify"}: code

```
[\[x\]](/url)
```
