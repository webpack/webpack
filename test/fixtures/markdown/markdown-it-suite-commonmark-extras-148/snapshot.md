## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:link[0,6] enter:label-link[0,4] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,3] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] exit:label-text[1,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[0,4] enter:resource[4,6] enter:resource-destination[5,5] exit:resource-destination[5,5] exit:resource[4,6] exit:link[0,6] enter:data[6,7] exit:data[6,7] enter:link[7,13] enter:label-link[7,11] enter:label-marker[7,8] exit:label-marker[7,8] enter:label-text[8,10] enter:chunk-text[8,10] enter:data[8,10] exit:data[8,10] exit:chunk-text[8,10] exit:label-text[8,10] enter:label-marker[10,11] exit:label-marker[10,11] exit:label-link[7,11] enter:resource[11,13] enter:resource-destination[12,12] exit:resource-destination[12,12] exit:resource[11,13] exit:link[7,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children[0]: Link[0,6] url[5,5]
      children: Text[1,3] value="*b"
    children[1]: Text[6,7] value=" "
    children[2]: Link[7,13] url[12,12]
      children: Text[8,10] value="c*"
```

## prints {"mode":"beautify"}: code

```
[*b](<>) [c*](<>)
```

## prints {"mode":"copy"}: code

```
[*b]() [c*]()

```
