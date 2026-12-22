## tokenizes: tokens

```
enter:paragraph[0,122] enter:chunk-text[0,121] enter:link[0,68] enter:label-link[0,34] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,33] enter:chunk-text[1,33] enter:data[1,33] exit:data[1,33] exit:chunk-text[1,33] exit:label-text[1,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[0,34] enter:resource[34,68] enter:resource-destination[35,67] exit:resource-destination[35,67] exit:resource[34,68] exit:link[0,68] enter:data[68,69] exit:data[68,69] enter:link[69,121] enter:label-link[69,95] enter:label-marker[69,70] exit:label-marker[69,70] enter:label-text[70,94] enter:chunk-text[70,94] enter:data[70,91] exit:data[70,91] enter:character-escape[91,93] exit:character-escape[91,93] enter:data[93,94] exit:data[93,94] exit:chunk-text[70,94] exit:label-text[70,94] enter:label-marker[94,95] exit:label-marker[94,95] exit:label-link[69,95] enter:resource[95,121] enter:resource-destination[96,120] exit:resource-destination[96,120] exit:resource[95,121] exit:link[69,121] exit:chunk-text[0,121] exit:paragraph[0,122] end=122
```

## parses: tree

```
Root[0,122]
  children: Paragraph[0,122]
    children[0]: Link[0,68] url[35,67]
      children[0]: Text[1,25] value="https://example.org/?a=b"
      children[1]: Text[25,30] value="&"
      children[2]: Text[30,33] value="c=d"
    children[1]: Text[68,69] value="\n"
    children[2]: Link[69,121] url[96,120]
      children[0]: Text[70,91] value="https://example.org/a"
      children[1]: Text[91,93] value="_"
      children[2]: Text[93,94] value="b"
```

## prints {"mode":"beautify"}: code

```
[https://example.org/?a=b&amp;c=d](https://example.org/?a=b&amp;c=d)
[https://example.org/a\_b](https://example.org/a_b)
```

## prints {"mode":"copy"}: code

```
[https://example.org/?a=b&amp;c=d](https://example.org/?a=b&amp;c=d)
[https://example.org/a\_b](https://example.org/a\_b)

```
