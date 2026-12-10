## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:link[0,13] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,13] enter:resource-destination[5,11] exit:resource-destination[5,11] exit:resource[3,13] exit:link[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children: Link[0,13] url[5,11]
      children: Text[1,2] value="x"
```

## prints {"mode":"minify"}: code

```
[x](<a\>b c>)
```

## prints {"mode":"beautify"}: code

```
[x](<a\>b c>)
```
