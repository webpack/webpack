## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:link[0,10] enter:label-link[0,8] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,7] enter:chunk-text[1,7] enter:data[1,7] exit:data[1,7] exit:chunk-text[1,7] exit:label-text[1,7] enter:label-marker[7,8] exit:label-marker[7,8] exit:label-link[0,8] enter:resource[8,10] enter:resource-destination[9,9] exit:resource-destination[9,9] exit:resource[8,10] exit:link[0,10] enter:data[10,12] exit:data[10,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,27] enter:chunk-text[14,26] enter:data[14,16] exit:data[14,16] enter:link[16,26] enter:label-link[16,24] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-text[17,23] enter:chunk-text[17,23] enter:data[17,23] exit:data[17,23] exit:chunk-text[17,23] exit:label-text[17,23] enter:label-marker[23,24] exit:label-marker[23,24] exit:label-link[16,24] enter:resource[24,26] enter:resource-destination[25,25] exit:resource-destination[25,25] exit:resource[24,26] exit:link[16,26] exit:chunk-text[14,26] exit:paragraph[14,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,13]
    children[0]: Link[0,10] url[9,9]
      children: Text[1,7] value="~~link"
    children[1]: Text[10,12] value="~~"
  children[1]: Paragraph[14,27]
    children[0]: Text[14,16] value="~~"
    children[1]: Link[16,26] url[25,25]
      children: Text[17,23] value="link~~"
```

## prints {"mode":"beautify"}: code

```
[~~link](<>)~~

~~[link~~](<>)
```

## prints {"mode":"copy"}: code

```
[~~link]()~~

~~[link~~]()

```
