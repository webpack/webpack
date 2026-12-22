## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:chunk-text[7,11] enter:data[7,11] exit:data[7,11] exit:chunk-text[7,11] exit:list-item[0,12] exit:list-unordered[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-ordered[13,28] enter:list-item[13,28] enter:list-item-prefix[13,15] enter:list-item-value[13,14] exit:list-item-value[13,14] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[13,15] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] enter:chunk-text[20,27] enter:data[20,27] exit:data[20,27] exit:chunk-text[20,27] exit:list-item[13,28] exit:list-ordered[13,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-unordered[29,36] enter:list-item[29,36] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,35] enter:data[31,35] exit:data[31,35] exit:chunk-text[31,35] exit:list-item[29,36] exit:list-unordered[29,36] enter:atx-heading[36,46] enter:atx-heading-sequence[36,37] exit:atx-heading-sequence[36,37] enter:atx-heading-text[38,45] enter:chunk-text[38,45] enter:data[38,45] exit:data[38,45] exit:chunk-text[38,45] exit:atx-heading-text[38,45] exit:atx-heading[36,46] end=46
```

## parses: tree

```
Root[0,46]
  children[0]: List[0,12]
    children: ListItem[0,12]
      children: Paragraph[2,12]
        children[0]: Text[2,6] value="item"
        children[1]: Text[6,7] value="\n"
        children[2]: Text[7,11] value="#tag"
  children[1]: List[13,28] value=1 ordered
    children: ListItem[13,28]
      children: Paragraph[16,28]
        children[0]: Text[16,19] value="one"
        children[1]: Text[19,20] value="\n"
        children[2]: Text[20,27] value="#######"
  children[2]: List[29,36]
    children: ListItem[29,36]
      children: Paragraph[31,36]
        children: Text[31,35] value="last"
  children[3]: Heading[36,46] value=1
    children: Text[38,45] value="heading"
```

## prints {"mode":"beautify"}: code

```
- item
  #tag

1. one
   #######

- last

# heading
```

## prints {"mode":"copy"}: code

```
- item
#tag

1. one
#######

- last
# heading

```
