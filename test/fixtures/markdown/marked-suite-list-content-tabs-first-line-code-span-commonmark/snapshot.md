## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:code-text[2,11] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] enter:code-text-data[3,10] exit:code-text-data[3,10] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] exit:code-text[2,11] exit:chunk-text[2,11] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children: Paragraph[2,12]
        children: InlineCode[2,11] value="foo\tbar"
```

## prints {"mode":"beautify"}: code

```
- `foo	bar`
```

## prints {"mode":"copy"}: code

```
- `foo	bar`

```
