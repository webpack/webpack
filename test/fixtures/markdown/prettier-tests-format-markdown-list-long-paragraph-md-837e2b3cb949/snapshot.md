## tokenizes: tokens

```
enter:list-unordered[0,93] enter:list-item[0,93] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,92] enter:data[2,92] exit:data[2,92] exit:chunk-text[2,92] exit:list-item[0,93] exit:list-unordered[0,93] end=93
```

## parses: tree

```
Root[0,93]
  children: List[0,93]
    children: ListItem[0,93]
      children: Paragraph[2,93]
        children: Text[2,92] value="This is a long long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
- This is a long long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"copy"}: code

```
- This is a long long long long long long long long long long long long long long paragraph.

```
