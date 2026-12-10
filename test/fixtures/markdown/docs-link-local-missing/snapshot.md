## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:link[0,21] enter:label-link[0,7] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,6] enter:chunk-text[1,6] enter:data[1,6] exit:data[1,6] exit:chunk-text[1,6] exit:label-text[1,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[0,7] enter:resource[7,21] enter:resource-destination[8,20] exit:resource-destination[8,20] exit:resource[7,21] exit:link[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Paragraph[0,22]
    children: Link[0,21] url[8,20]
      children: Text[1,6] value="guide"
```

## prints {"mode":"minify"}: code

```
[guide](./missing.md)
```

## prints {"mode":"beautify"}: code

```
[guide](./missing.md)
```
