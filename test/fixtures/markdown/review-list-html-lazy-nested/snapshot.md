## tokenizes: tokens

```
enter:list-unordered[0,97] enter:list-item[0,97] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,61] enter:list-item[10,61] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:chunk-text[16,22] enter:html-text[16,22] exit:html-text[16,22] exit:chunk-text[16,22] enter:chunk-text[25,32] enter:html-text[25,32] exit:html-text[25,32] exit:chunk-text[25,32] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] enter:chunk-text[45,49] enter:data[45,49] exit:data[45,49] exit:chunk-text[45,49] enter:chunk-text[54,60] enter:data[54,60] exit:data[54,60] exit:chunk-text[54,60] exit:list-item[10,61] exit:list-unordered[10,61] enter:chunk-text[63,96] enter:emphasis[63,70] enter:attention-sequence[63,64] exit:attention-sequence[63,64] enter:chunk-text[64,69] enter:data[64,69] exit:data[64,69] exit:chunk-text[64,69] enter:attention-sequence[69,70] exit:attention-sequence[69,70] exit:emphasis[63,70] enter:data[70,71] exit:data[70,71] enter:link[71,83] enter:label-link[71,77] enter:label-marker[71,72] exit:label-marker[71,72] enter:label-text[72,76] enter:chunk-text[72,76] enter:data[72,76] exit:data[72,76] exit:chunk-text[72,76] exit:label-text[72,76] enter:label-marker[76,77] exit:label-marker[76,77] exit:label-link[71,77] enter:resource[77,83] enter:resource-destination[78,82] exit:resource-destination[78,82] exit:resource[77,83] exit:link[71,83] enter:data[83,84] exit:data[83,84] enter:html-text[84,87] exit:html-text[84,87] enter:data[87,92] exit:data[87,92] enter:html-text[92,96] exit:html-text[92,96] exit:chunk-text[63,96] exit:list-item[0,97] exit:list-unordered[0,97] end=97
```

## parses: tree

```
Root[0,97]
  children: List[0,97]
    children: ListItem[0,97]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="outer"
      children[1]: List[10,61]
        children: ListItem[10,61]
          children[0]: Paragraph[12,33]
            children[0]: Text[12,13] value="a"
            children[1]: Text[13,14] value="\n"
            children[2]: Html[16,22] value="<span>"
            children[3]: Text[22,23] value="\n"
            children[4]: Html[25,32] value="</span>"
          children[1]: Code[37,61] value="code\n"
      children[2]: Paragraph[63,97]
        children[0]: Emphasis[63,70]
          children: Text[64,69] value="after"
        children[1]: Text[70,71] value=" "
        children[2]: Link[71,83] url[78,82]
          children: Text[72,76] value="link"
        children[3]: Text[83,84] value=" "
        children[4]: Html[84,87] value="<b>"
        children[5]: Text[87,92] value="after"
        children[6]: Html[92,96] value="</b>"
```

## prints {"mode":"beautify"}: code

````
- outer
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
- outer
  - a
  <span>
  </span>
    ```
    code
       ```
  *after* [link](/url) <b>after</b>

````
