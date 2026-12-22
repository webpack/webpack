## tokenizes: tokens

```
enter:list-unordered[0,28] enter:list-item[0,28] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[4,11] enter:data[4,11] exit:data[4,11] exit:chunk-text[4,11] enter:chunk-text[12,19] enter:data[12,19] exit:data[12,19] exit:chunk-text[12,19] enter:chunk-text[20,27] enter:data[20,27] exit:data[20,27] exit:chunk-text[20,27] exit:list-item[0,28] exit:list-unordered[0,28] end=28
```

## parses: tree

```
Root[0,28]
  children: List[0,28]
    children: ListItem[0,28]
      children: Paragraph[4,28]
        children[0]: Text[4,11] value="foo|foo"
        children[1]: Text[11,12] value="\n"
        children[2]: Text[12,19] value="---|---"
        children[3]: Text[19,20] value="\n"
        children[4]: Text[20,27] value="bar|bar"
```

## prints {"mode":"beautify"}: code

```
- foo|foo
  ---|---
  bar|bar
```

## prints {"mode":"copy"}: code

```
-   foo|foo
---|---
bar|bar

```
