## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:link[0,15] enter:label-link[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,6] enter:chunk-text[1,6] enter:data[1,6] exit:data[1,6] exit:chunk-text[1,6] exit:label-text[1,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[0,7] enter:resource[7,15] enter:resource-destination[8,14] exit:resource-destination[8,14] exit:resource[7,15] exit:link[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children: Link[0,15] url[8,14]
      children: Text[1,6] value="hello"
```

## prints {"mode":"beautify"}: code

```
[hello](#world)
```

## prints {"mode":"copy"}: code

```
[hello](#world)

```
