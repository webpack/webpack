## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:label-image[0,49] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,32] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,31] enter:chunk-text[2,31] enter:data[2,16] exit:data[2,16] enter:emphasis[16,24] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,23] enter:data[17,23] exit:data[17,23] exit:chunk-text[17,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[16,24] enter:data[24,31] exit:data[24,31] exit:chunk-text[2,31] exit:label-text[2,31] enter:label-marker[31,32] exit:label-marker[31,32] exit:label-link[1,32] enter:resource[32,49] enter:resource-destination[33,40] exit:resource-destination[33,40] enter:resource-title[42,47] exit:resource-title[42,47] exit:resource[32,49] exit:label-image[0,49] exit:chunk-text[0,49] exit:paragraph[0,50] end=50
```

## parses: tree

```
Root[0,50]
  children: Paragraph[0,50]
    children: Image[0,49] url[33,40] title[42,47]
      children[0]: Text[2,16] value="alt text with "
      children[1]: Emphasis[16,24]
        children: Text[17,23] value="entity"
      children[2]: Text[24,25] value=" "
      children[3]: Text[25,31] value="©"
```

## prints {"mode":"beautify"}: code

```
![alt text with *entity* &copy;](img.png "title")
```

## prints {"mode":"copy"}: code

```
![alt text with *entity* &copy;](img.png 'title')

```
