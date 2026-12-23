## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,13] enter:chunk-text[1,12] enter:link[1,12] enter:label-link[1,4] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,3] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:label-text[2,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[1,4] enter:resource[4,12] enter:resource-destination[5,11] exit:resource-destination[5,11] exit:resource[4,12] exit:link[1,12] exit:chunk-text[1,12] exit:paragraph[1,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[1,13]
    children: Link[1,12] url[5,11]
      children: Text[2,3] value="x"
```

## prints {"mode":"beautify"}: code

```
[x]( /url )
```

## prints {"mode":"copy"}: code

```

[x]( /url )

```
