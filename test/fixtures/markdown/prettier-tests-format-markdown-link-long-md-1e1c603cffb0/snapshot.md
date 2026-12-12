## tokenizes: tokens

```
enter:paragraph[0,94] enter:chunk-text[0,93] enter:link[0,93] enter:label-link[0,16] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,15] enter:chunk-text[1,15] enter:data[1,15] exit:data[1,15] exit:chunk-text[1,15] exit:label-text[1,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[0,16] enter:resource[16,93] enter:resource-destination[17,92] exit:resource-destination[17,92] exit:resource[16,93] exit:link[0,93] exit:chunk-text[0,93] exit:paragraph[0,94] end=94
```

## parses: tree

```
Root[0,94]
  children: Paragraph[0,94]
    children: Link[0,93] url[17,92]
      children: Text[1,15] value="podium context"
```

## prints {"mode":"beautify"}: code

```
[podium context](https://github.schibsted.io/finn/podium/tree/master/packages/podium-context)
```

## prints {"mode":"copy"}: code

```
[podium context](https://github.schibsted.io/finn/podium/tree/master/packages/podium-context)

```
