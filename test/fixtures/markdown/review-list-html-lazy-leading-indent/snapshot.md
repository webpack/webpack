## tokenizes: tokens

```
enter:list-unordered[0,53] enter:list-item[0,53] enter:list-item-prefix[2,3] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[2,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:chunk-text[8,14] enter:html-text[8,14] exit:html-text[8,14] exit:chunk-text[8,14] enter:chunk-text[17,24] enter:html-text[17,24] exit:html-text[17,24] exit:chunk-text[17,24] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] enter:chunk-text[37,41] enter:data[37,41] exit:data[37,41] exit:chunk-text[37,41] enter:chunk-text[46,52] enter:data[46,52] exit:data[46,52] exit:chunk-text[46,52] exit:list-item[0,53] exit:list-unordered[0,53] enter:paragraph[53,89] enter:chunk-text[53,88] enter:data[53,55] exit:data[53,55] enter:emphasis[55,62] enter:attention-sequence[55,56] exit:attention-sequence[55,56] enter:chunk-text[56,61] enter:data[56,61] exit:data[56,61] exit:chunk-text[56,61] enter:attention-sequence[61,62] exit:attention-sequence[61,62] exit:emphasis[55,62] enter:data[62,63] exit:data[62,63] enter:link[63,75] enter:label-link[63,69] enter:label-marker[63,64] exit:label-marker[63,64] enter:label-text[64,68] enter:chunk-text[64,68] enter:data[64,68] exit:data[64,68] exit:chunk-text[64,68] exit:label-text[64,68] enter:label-marker[68,69] exit:label-marker[68,69] exit:label-link[63,69] enter:resource[69,75] enter:resource-destination[70,74] exit:resource-destination[70,74] exit:resource[69,75] exit:link[63,75] enter:data[75,76] exit:data[75,76] enter:html-text[76,79] exit:html-text[76,79] enter:data[79,84] exit:data[79,84] enter:html-text[84,88] exit:html-text[84,88] exit:chunk-text[53,88] exit:paragraph[53,89] end=89
```

## parses: tree

```
Root[0,89]
  children[0]: List[0,53]
    children: ListItem[0,53]
      children[0]: Paragraph[4,25]
        children[0]: Text[4,5] value="a"
        children[1]: Text[5,6] value="\n"
        children[2]: Html[8,14] value="<span>"
        children[3]: Text[14,15] value="\n"
        children[4]: Html[17,24] value="</span>"
      children[1]: Code[29,53] value="code\n"
  children[1]: Paragraph[53,89]
    children[0]: Emphasis[55,62]
      children: Text[56,61] value="after"
    children[1]: Text[62,63] value=" "
    children[2]: Link[63,75] url[70,74]
      children: Text[64,68] value="link"
    children[3]: Text[75,76] value=" "
    children[4]: Html[76,79] value="<b>"
    children[5]: Text[79,84] value="after"
    children[6]: Html[84,88] value="</b>"
```

## prints {"mode":"beautify"}: code

````
- a
  <span>
  </span>
  ```
  code
  ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
  - a
  <span>
  </span>
    ```
    code
       ```
  *after* [link](/url) <b>after</b>

````
