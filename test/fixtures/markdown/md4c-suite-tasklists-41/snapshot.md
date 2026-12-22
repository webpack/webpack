## tokenizes: tokens

```
enter:list-unordered[0,96] enter:list-item[0,47] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] enter:list-unordered[11,47] enter:list-item[11,21] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,20] enter:data[13,20] exit:data[13,20] exit:chunk-text[13,20] exit:list-item[11,21] enter:list-item[24,34] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,33] enter:data[26,33] exit:data[26,33] exit:chunk-text[26,33] exit:list-item[24,34] enter:list-item[37,47] enter:list-item-prefix[37,38] enter:list-item-marker[37,38] exit:list-item-marker[37,38] exit:list-item-prefix[37,38] enter:chunk-text[39,46] enter:data[39,46] exit:data[39,46] exit:chunk-text[39,46] exit:list-item[37,47] exit:list-unordered[11,47] exit:list-item[0,47] enter:list-item[47,96] enter:list-item-prefix[48,49] enter:list-item-marker[48,49] exit:list-item-marker[48,49] exit:list-item-prefix[48,49] enter:chunk-text[50,54] enter:data[50,54] exit:data[50,54] exit:chunk-text[50,54] enter:list-unordered[58,96] enter:list-item[58,68] enter:list-item-prefix[58,59] enter:list-item-marker[58,59] exit:list-item-marker[58,59] exit:list-item-prefix[58,59] enter:chunk-text[60,67] enter:data[60,67] exit:data[60,67] exit:chunk-text[60,67] exit:list-item[58,68] enter:list-item[71,82] enter:list-item-prefix[71,72] enter:list-item-marker[71,72] exit:list-item-marker[71,72] exit:list-item-prefix[71,72] enter:chunk-text[73,81] enter:data[73,81] exit:data[73,81] exit:chunk-text[73,81] exit:list-item[71,82] enter:list-item[85,96] enter:list-item-prefix[85,86] enter:list-item-marker[85,86] exit:list-item-marker[85,86] exit:list-item-prefix[85,86] enter:chunk-text[87,95] enter:data[87,95] exit:data[87,95] exit:chunk-text[87,95] exit:list-item[85,96] exit:list-unordered[58,96] exit:list-item[47,96] exit:list-unordered[0,96] end=96
```

## parses: tree

```
Root[0,96]
  children: List[0,96]
    children[0]: ListItem[0,47]
      children[0]: Paragraph[3,8]
        children: Text[3,7] value="xxx:"
      children[1]: List[11,47]
        children[0]: ListItem[11,21]
          children: Paragraph[13,21]
            children: Text[13,20] value="[x] foo"
        children[1]: ListItem[24,34]
          children: Paragraph[26,34]
            children: Text[26,33] value="[x] bar"
        children[2]: ListItem[37,47]
          children: Paragraph[39,47]
            children: Text[39,46] value="[ ] baz"
    children[1]: ListItem[47,96]
      children[0]: Paragraph[50,55]
        children: Text[50,54] value="yyy:"
      children[1]: List[58,96]
        children[0]: ListItem[58,68]
          children: Paragraph[60,68]
            children: Text[60,67] value="[ ] qux"
        children[1]: ListItem[71,82]
          children: Paragraph[73,82]
            children: Text[73,81] value="[x] quux"
        children[2]: ListItem[85,96]
          children: Paragraph[87,96]
            children: Text[87,95] value="[ ] quuz"
```

## prints {"mode":"beautify"}: code

```
* xxx:
  * [x] foo
  * [x] bar
  * [ ] baz
* yyy:
  * [ ] qux
  * [x] quux
  * [ ] quuz
```

## prints {"mode":"copy"}: code

```
 * xxx:
   * [x] foo
   * [x] bar
   * [ ] baz
 * yyy:
   * [ ] qux
   * [x] quux
   * [ ] quuz

```
