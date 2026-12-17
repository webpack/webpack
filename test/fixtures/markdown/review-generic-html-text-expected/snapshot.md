## tokenizes: tokens

```
enter:list-unordered[0,32] enter:list-item[0,32] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:chunk-text[18,22] enter:data[18,22] exit:data[18,22] exit:chunk-text[18,22] enter:chunk-text[25,31] enter:data[25,31] exit:data[25,31] exit:chunk-text[25,31] exit:list-item[0,32] exit:list-unordered[0,32] enter:paragraph[32,66] enter:chunk-text[32,65] enter:emphasis[32,39] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,38] enter:data[33,38] exit:data[33,38] exit:chunk-text[33,38] enter:attention-sequence[38,39] exit:attention-sequence[38,39] exit:emphasis[32,39] enter:data[39,40] exit:data[39,40] enter:link[40,52] enter:label-link[40,46] enter:label-marker[40,41] exit:label-marker[40,41] enter:label-text[41,45] enter:chunk-text[41,45] enter:data[41,45] exit:data[41,45] exit:chunk-text[41,45] exit:label-text[41,45] enter:label-marker[45,46] exit:label-marker[45,46] exit:label-link[40,46] enter:resource[46,52] enter:resource-destination[47,51] exit:resource-destination[47,51] exit:resource[46,52] exit:link[40,52] enter:data[52,53] exit:data[52,53] enter:html-text[53,56] exit:html-text[53,56] enter:data[56,61] exit:data[56,61] enter:html-text[61,65] exit:html-text[61,65] exit:chunk-text[32,65] exit:paragraph[32,66] end=66
```

## parses: tree

```
Root[0,66]
  children[0]: List[0,32]
    children: ListItem[0,32]
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="changed"
      children[1]: Code[12,32] value="code\n"
  children[1]: Paragraph[32,66]
    children[0]: Emphasis[32,39]
      children: Text[33,38] value="after"
    children[1]: Text[39,40] value=" "
    children[2]: Link[40,52] url[47,51]
      children: Text[41,45] value="link"
    children[3]: Text[52,53] value=" "
    children[4]: Html[53,56] value="<b>"
    children[5]: Text[56,61] value="after"
    children[6]: Html[61,65] value="</b>"
```

## prints {"mode":"beautify"}: code

````
- changed
  ```
  code
  ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
- changed
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
