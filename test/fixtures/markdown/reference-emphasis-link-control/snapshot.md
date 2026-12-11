## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:emphasis[0,9] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,8] enter:link[1,8] enter:label-link[1,4] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,3] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:label-text[2,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[1,4] enter:resource[4,8] enter:resource-destination[5,7] exit:resource-destination[5,7] exit:resource[4,8] exit:link[1,8] exit:chunk-text[1,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Paragraph[0,10]
    children: Emphasis[0,9]
      children: Link[1,8] url[5,7]
        children: Text[2,3] value="x"
```

## prints {"mode":"beautify"}: code

```
*[x](ab)*
```

## prints {"mode":"copy"}: code

```
*[x](ab)*

```
