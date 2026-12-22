## tokenizes: tokens

```
enter:list-unordered[0,69] enter:list-item[0,69] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:chunk-text[9,23] enter:data[9,23] exit:data[9,23] exit:chunk-text[9,23] enter:chunk-text[24,47] enter:data[24,47] exit:data[24,47] exit:chunk-text[24,47] enter:list-unordered[50,69] enter:list-item[50,69] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,68] enter:data[54,68] exit:data[54,68] exit:chunk-text[54,68] exit:list-item[50,69] exit:list-unordered[50,69] exit:list-item[0,69] exit:list-unordered[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: List[0,69]
    children: ListItem[0,69]
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="list"
      children[1]: Blockquote[9,48]
        children: Paragraph[13,48]
          children[0]: Text[13,23] value="blockquote"
          children[1]: Text[23,24] value="\n"
          children[2]: Text[24,47] value="blockquote continuation"
      children[2]: List[50,69]
        children: ListItem[50,69]
          children: Paragraph[54,69]
            children: Text[54,68] value="next list item"
```

## prints {"mode":"beautify"}: code

```
- list
  > blockquote
  > blockquote continuation
  - next list item
```

## prints {"mode":"copy"}: code

```
- list
    > blockquote
blockquote continuation
    - next list item

```
