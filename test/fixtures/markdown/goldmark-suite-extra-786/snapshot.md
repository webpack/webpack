## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,37] enter:label-image[0,37] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,8] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,7] enter:chunk-text[2,7] enter:character-escape[2,4] exit:character-escape[2,4] enter:data[4,7] exit:data[4,7] exit:chunk-text[2,7] exit:label-text[2,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[1,8] enter:resource[8,37] enter:resource-destination[9,36] exit:resource-destination[9,36] exit:resource[8,37] exit:label-image[0,37] exit:chunk-text[0,37] exit:paragraph[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: Paragraph[0,38]
    children: Image[0,37] url[9,36]
      children[0]: Text[2,4] value="`"
      children[1]: Text[4,7] value="alt"
```

## prints {"mode":"beautify"}: code

```
![\`alt](https://example.com/img.png)
```

## prints {"mode":"copy"}: code

```
![\`alt](https://example.com/img.png)

```
