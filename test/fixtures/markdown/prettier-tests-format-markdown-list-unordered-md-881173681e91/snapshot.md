## tokenizes: tokens

```
enter:list-unordered[0,92] enter:list-item[0,40] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,12] enter:data[2,12] exit:data[2,12] exit:chunk-text[2,12] enter:list-unordered[15,40] enter:list-item[15,40] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,39] enter:data[19,39] exit:data[19,39] exit:chunk-text[19,39] exit:list-item[15,40] exit:list-unordered[15,40] exit:list-item[0,40] enter:list-item[40,92] enter:list-item-prefix[40,41] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[40,41] enter:chunk-text[42,52] enter:data[42,52] exit:data[42,52] exit:chunk-text[42,52] enter:list-unordered[55,92] enter:list-item[55,92] enter:list-item-prefix[57,58] enter:list-item-marker[57,58] exit:list-item-marker[57,58] exit:list-item-prefix[57,58] enter:chunk-text[59,70] enter:data[59,70] exit:data[59,70] exit:chunk-text[59,70] enter:list-unordered[77,92] enter:list-item[77,92] enter:list-item-prefix[79,80] enter:list-item-marker[79,80] exit:list-item-marker[79,80] exit:list-item-prefix[79,80] enter:chunk-text[81,91] enter:data[81,91] exit:data[81,91] exit:chunk-text[81,91] exit:list-item[77,92] exit:list-unordered[77,92] exit:list-item[55,92] exit:list-unordered[55,92] exit:list-item[40,92] exit:list-unordered[0,92] end=92
```

## parses: tree

```
Root[0,92]
  children: List[0,92]
    children[0]: ListItem[0,40]
      children[0]: Paragraph[2,13]
        children: Text[2,12] value="first line"
      children[1]: List[15,40]
        children: ListItem[15,40]
          children: Paragraph[19,40]
            children: Text[19,39] value="second line indented"
    children[1]: ListItem[40,92]
      children[0]: Paragraph[42,53]
        children: Text[42,52] value="third line"
      children[1]: List[55,92]
        children: ListItem[55,92]
          children[0]: Paragraph[59,71]
            children: Text[59,70] value="fourth line"
          children[1]: List[77,92]
            children: ListItem[77,92]
              children: Paragraph[81,92]
                children: Text[81,91] value="fifth line"
```

## prints {"mode":"beautify"}: code

```
- first line
  - second line indented
- third line
  - fourth line
    - fifth line
```

## prints {"mode":"copy"}: code

```
- first line
    - second line indented
- third line
    - fourth line
        - fifth line

```
