## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:emphasis[0,10] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,9] enter:link[1,9] enter:label-link[1,4] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,3] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:label-text[2,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[1,4] enter:resource[4,9] enter:resource-destination[5,8] exit:resource-destination[5,8] exit:resource[4,9] exit:link[1,9] exit:chunk-text[1,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Emphasis[0,10]
      children: Link[1,9] url[5,8]
        children: Text[2,3] value="x"
```

## prints {"mode":"beautify"}: code

```
*[x](a*b)*
```

## prints {"mode":"copy"}: code

```
*[x](a*b)*

```
