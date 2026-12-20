## tokenizes: tokens

```
enter:paragraph[0,47] enter:chunk-text[0,46] enter:label-image[0,46] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,8] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:label-text[2,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[1,8] enter:resource[8,46] enter:resource-destination[9,37] exit:resource-destination[9,37] enter:resource-title[39,44] exit:resource-title[39,44] exit:resource[8,46] exit:label-image[0,46] exit:chunk-text[0,46] exit:paragraph[0,47] end=47
```

## parses: tree

```
Root[0,47]
  children: Paragraph[0,47]
    children: Image[0,46] url[9,37] title[39,44]
      children: Text[2,7] value="hello"
```

## prints {"mode":"beautify"}: code

```
![hello](http://example.com/image.png "title")
```

## prints {"mode":"copy"}: code

```
![hello](http://example.com/image.png "title")

```
