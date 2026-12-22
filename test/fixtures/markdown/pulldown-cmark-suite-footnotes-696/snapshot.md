## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:label-image[0,39] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,12] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,11] enter:chunk-text[2,11] enter:data[2,7] exit:data[2,7] enter:data[7,11] exit:data[7,11] exit:chunk-text[2,11] exit:label-text[2,11] enter:label-marker[11,12] exit:label-marker[11,12] exit:label-link[1,12] enter:resource[12,39] enter:resource-destination[13,38] exit:resource-destination[13,38] exit:resource[12,39] exit:label-image[0,39] exit:chunk-text[0,39] exit:paragraph[0,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,52] enter:chunk-text[41,51] enter:data[41,51] exit:data[41,51] exit:chunk-text[41,51] exit:paragraph[41,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Paragraph[0,40]
    children: Image[0,39] url[13,38]
      children[0]: Text[2,7] value="image"
      children[1]: LinkReference[7,11] name="^1" value="^1"
        children: Text[8,10] value="^1"
  children[1]: Definition[41,52] name="^1" value="^1" url[47,51]
```

## prints {"mode":"beautify"}: code

```
![image[^1]](https://example.com/a.png)

[^1]: note
```

## prints {"mode":"copy"}: code

```
![image[^1]](https://example.com/a.png)

[^1]: note

```
