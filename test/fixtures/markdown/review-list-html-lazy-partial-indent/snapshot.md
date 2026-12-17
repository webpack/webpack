## tokenizes: tokens

```
enter:list-unordered[0,43] enter:list-item[0,43] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[5,11] enter:html-text[5,11] exit:html-text[5,11] exit:chunk-text[5,11] enter:chunk-text[13,20] enter:html-text[13,20] exit:html-text[13,20] exit:chunk-text[13,20] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] enter:chunk-text[29,33] enter:data[29,33] exit:data[29,33] exit:chunk-text[29,33] enter:chunk-text[36,42] enter:data[36,42] exit:data[36,42] exit:chunk-text[36,42] exit:list-item[0,43] exit:list-unordered[0,43] enter:paragraph[43,77] enter:chunk-text[43,76] enter:emphasis[43,50] enter:attention-sequence[43,44] exit:attention-sequence[43,44] enter:chunk-text[44,49] enter:data[44,49] exit:data[44,49] exit:chunk-text[44,49] enter:attention-sequence[49,50] exit:attention-sequence[49,50] exit:emphasis[43,50] enter:data[50,51] exit:data[50,51] enter:link[51,63] enter:label-link[51,57] enter:label-marker[51,52] exit:label-marker[51,52] enter:label-text[52,56] enter:chunk-text[52,56] enter:data[52,56] exit:data[52,56] exit:chunk-text[52,56] exit:label-text[52,56] enter:label-marker[56,57] exit:label-marker[56,57] exit:label-link[51,57] enter:resource[57,63] enter:resource-destination[58,62] exit:resource-destination[58,62] exit:resource[57,63] exit:link[51,63] enter:data[63,64] exit:data[63,64] enter:html-text[64,67] exit:html-text[64,67] enter:data[67,72] exit:data[67,72] enter:html-text[72,76] exit:html-text[72,76] exit:chunk-text[43,76] exit:paragraph[43,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: List[0,43]
    children: ListItem[0,43]
      children[0]: Paragraph[2,21]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: Html[5,11] value="<span>"
        children[3]: Text[11,12] value="\n"
        children[4]: Html[13,20] value="</span>"
      children[1]: Code[23,43] value="code\n"
  children[1]: Paragraph[43,77]
    children[0]: Emphasis[43,50]
      children: Text[44,49] value="after"
    children[1]: Text[50,51] value=" "
    children[2]: Link[51,63] url[58,62]
      children: Text[52,56] value="link"
    children[3]: Text[63,64] value=" "
    children[4]: Html[64,67] value="<b>"
    children[5]: Text[67,72] value="after"
    children[6]: Html[72,76] value="</b>"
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
