## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:link[0,8] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,8] enter:resource-destination[7,7] exit:resource-destination[7,7] exit:resource[6,8] exit:link[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children: Link[0,8] url[7,7]
      children: Text[1,5] value="__._"
```

## prints {"mode":"beautify"}: code

```
[__._](<>)
```

## prints {"mode":"copy"}: code

```
[__._]()

```
