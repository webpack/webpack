## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:label-image[0,38] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,8] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:label-text[2,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[1,8] enter:resource[8,38] enter:resource-destination[9,37] exit:resource-destination[9,37] exit:resource[8,38] exit:label-image[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children: Paragraph[0,39]
    children: Image[0,38] url[9,37]
      children: Text[2,7] value="hello"
```

## prints {"mode":"beautify"}: code

```
![hello](http://example.com/image.png)
```

## prints {"mode":"copy"}: code

```
![hello](http://example.com/image.png)

```
