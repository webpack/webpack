## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:link[0,19] enter:label-link[0,9] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,8] enter:chunk-text[1,8] enter:data[1,8] exit:data[1,8] exit:chunk-text[1,8] exit:label-text[1,8] enter:label-marker[8,9] exit:label-marker[8,9] exit:label-link[0,9] enter:resource[9,19] enter:resource-destination[10,18] exit:resource-destination[10,18] exit:resource[9,19] exit:link[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,38] enter:chunk-text[21,37] enter:data[21,37] exit:data[21,37] exit:chunk-text[21,37] exit:paragraph[21,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Paragraph[0,20]
    children: Link[0,19] url[10,18]
      children: Text[1,8] value="link__1"
  children[1]: Paragraph[21,38]
    children: Text[21,37] value="link 1{#link__1}"
```

## prints {"mode":"beautify"}: code

```
[link__1](#link__1)

link 1{#link__1}
```

## prints {"mode":"copy"}: code

```
[link__1](#link__1)

link 1{#link__1}

```
