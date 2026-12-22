## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:link[0,9] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,3] exit:data[1,3] enter:hard-break-escape[3,5] exit:hard-break-escape[3,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,9] enter:resource-destination[7,8] exit:resource-destination[7,8] exit:resource[6,9] exit:link[0,9] enter:data[9,11] exit:data[9,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Link[0,9] url[7,8]
      children[0]: Text[1,3] value="a*"
      children[1]: Break[3,5]
    children[1]: Text[9,11] value=" c"
```

## prints {"mode":"beautify"}: code

```
[a*\
](b) c
```

## prints {"mode":"copy"}: code

```
[a*\
](b) c

```
