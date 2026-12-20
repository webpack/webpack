## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:link[0,10] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,10] enter:resource-destination[5,5] exit:resource-destination[5,5] enter:resource-title[8,8] exit:resource-title[8,8] exit:resource[3,10] exit:link[0,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:data[12,22] exit:data[12,22] exit:chunk-text[12,22] exit:paragraph[12,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,11]
    children: Link[0,10] url[5,5] title[8,8]
      children: Text[1,2] value="x"
  children[1]: Definition[12,23] name="x" value="x" url[18,18] title[21,21]
```

## prints {"mode":"beautify"}: code

```
[x](<> "")

[x]: <> ""
```

## prints {"mode":"copy"}: code

```
[x](<> "")

[x]: <> ""

```
