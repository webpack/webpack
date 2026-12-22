## tokenizes: tokens

```
enter:list-unordered[0,44] enter:list-item[0,34] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:list-unordered[12,34] enter:list-item[12,22] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,21] enter:data[14,21] exit:data[14,21] exit:chunk-text[14,21] exit:list-item[12,22] enter:list-item[24,34] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,33] enter:data[26,33] exit:data[26,33] exit:chunk-text[26,33] exit:list-item[24,34] exit:list-unordered[12,34] exit:list-item[0,34] enter:list-item[34,44] enter:list-item-prefix[34,35] enter:list-item-marker[34,35] exit:list-item-marker[34,35] exit:list-item-prefix[34,35] enter:chunk-text[36,43] enter:data[36,43] exit:data[36,43] exit:chunk-text[36,43] exit:list-item[34,44] exit:list-unordered[0,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:paragraph[45,115] enter:chunk-text[45,114] enter:data[45,114] exit:data[45,114] exit:chunk-text[45,114] exit:paragraph[45,115] enter:list-unordered[115,159] enter:list-item[115,149] enter:list-item-prefix[115,116] enter:list-item-marker[115,116] exit:list-item-marker[115,116] exit:list-item-prefix[115,116] enter:chunk-text[117,124] enter:data[117,124] exit:data[117,124] exit:chunk-text[117,124] enter:list-unordered[127,149] enter:list-item[127,137] enter:list-item-prefix[127,128] enter:list-item-marker[127,128] exit:list-item-marker[127,128] exit:list-item-prefix[127,128] enter:chunk-text[129,136] enter:data[129,136] exit:data[129,136] exit:chunk-text[129,136] exit:list-item[127,137] enter:list-item[139,149] enter:list-item-prefix[139,140] enter:list-item-marker[139,140] exit:list-item-marker[139,140] exit:list-item-prefix[139,140] enter:chunk-text[141,148] enter:data[141,148] exit:data[141,148] exit:chunk-text[141,148] exit:list-item[139,149] exit:list-unordered[127,149] exit:list-item[115,149] enter:list-item[149,159] enter:list-item-prefix[149,150] enter:list-item-marker[149,150] exit:list-item-marker[149,150] exit:list-item-prefix[149,150] enter:chunk-text[151,158] enter:data[151,158] exit:data[151,158] exit:chunk-text[151,158] exit:list-item[149,159] exit:list-unordered[115,159] end=159
```

## parses: tree

```
Root[0,159]
  children[0]: List[0,44]
    children[0]: ListItem[0,34]
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="[x] foo"
      children[1]: List[12,34]
        children[0]: ListItem[12,22]
          children: Paragraph[14,22]
            children: Text[14,21] value="[ ] bar"
        children[1]: ListItem[24,34]
          children: Paragraph[26,34]
            children: Text[26,33] value="[x] baz"
    children[1]: ListItem[34,44]
      children: Paragraph[36,44]
        children: Text[36,43] value="[ ] bim"
  children[1]: Paragraph[45,115]
    children: Text[45,114] value="Show a regular (non task) list to show that it has the same structure"
  children[2]: List[115,159]
    children[0]: ListItem[115,149]
      children[0]: Paragraph[117,125]
        children: Text[117,124] value="[@] foo"
      children[1]: List[127,149]
        children[0]: ListItem[127,137]
          children: Paragraph[129,137]
            children: Text[129,136] value="[@] bar"
        children[1]: ListItem[139,149]
          children: Paragraph[141,149]
            children: Text[141,148] value="[@] baz"
    children[1]: ListItem[149,159]
      children: Paragraph[151,159]
        children: Text[151,158] value="[@] bim"
```

## prints {"mode":"beautify"}: code

```
- [x] foo
  - [ ] bar
  - [x] baz
- [ ] bim

Show a regular (non task) list to show that it has the same structure

- [@] foo
  - [@] bar
  - [@] baz
- [@] bim
```

## prints {"mode":"copy"}: code

```
- [x] foo
  - [ ] bar
  - [x] baz
- [ ] bim

Show a regular (non task) list to show that it has the same structure
- [@] foo
  - [@] bar
  - [@] baz
- [@] bim

```
