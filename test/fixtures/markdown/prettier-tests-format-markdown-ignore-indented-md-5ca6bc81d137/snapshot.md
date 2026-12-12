## tokenizes: tokens

```
enter:list-unordered[0,118] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] enter:list-item[6,12] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:list-item[6,12] enter:list-item[12,118] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] enter:chunk-text[20,44] enter:data[20,44] exit:data[20,44] exit:chunk-text[20,44] enter:list-unordered[47,118] enter:list-item[47,118] enter:list-item-prefix[47,48] enter:list-item-marker[47,48] exit:list-item-marker[47,48] exit:list-item-prefix[47,48] enter:chunk-text[49,68] enter:data[49,68] exit:data[49,68] exit:chunk-text[49,68] enter:chunk-text[73,92] enter:data[73,92] exit:data[73,92] exit:chunk-text[73,92] enter:chunk-text[97,117] enter:data[97,117] exit:data[97,117] exit:chunk-text[97,117] exit:list-item[47,118] exit:list-unordered[47,118] exit:list-item[12,118] exit:list-unordered[0,118] end=118
```

## parses: tree

```
Root[0,118]
  children: List[0,118]
    children[0]: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="123"
    children[1]: ListItem[6,12]
      children: Paragraph[8,12]
        children: Text[8,11] value="456"
    children[2]: ListItem[12,118]
      children[0]: Paragraph[14,18]
        children: Text[14,17] value="789"
      children[1]: Html[20,45] value="<!-- prettier-ignore -->\n"
      children[2]: List[47,118]
        children: ListItem[47,118]
          children: Paragraph[49,118]
            children[0]: Text[49,68] value="This is a long long"
            children[1]: Text[68,69] value="\n"
            children[2]: Text[73,92] value="long long long long"
            children[3]: Text[92,93] value="\n"
            children[4]: Text[97,117] value="long long paragraph."
```

## prints {"mode":"beautify"}: code

```
- 123
- 456
- 789
  <!-- prettier-ignore -->
  - This is a long long
    long long long long
    long long paragraph.
```

## prints {"mode":"copy"}: code

```
- 123
- 456
- 789
  <!-- prettier-ignore -->
  - This is a long long
    long long long long
    long long paragraph.

```
