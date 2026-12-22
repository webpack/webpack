## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] enter:list-unordered[21,25] enter:list-item[21,25] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,24] enter:data[23,24] exit:data[23,24] exit:chunk-text[23,24] exit:list-item[21,25] exit:list-unordered[21,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:list-unordered[26,30] enter:list-item[26,30] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] exit:list-item[26,30] exit:list-unordered[26,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:list-ordered[31,36] enter:list-item[31,36] enter:list-item-prefix[31,33] enter:list-item-value[31,32] exit:list-item-value[31,32] enter:list-item-marker[32,33] exit:list-item-marker[32,33] exit:list-item-prefix[31,33] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] exit:list-item[31,36] exit:list-ordered[31,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:list-ordered[37,42] enter:list-item[37,42] enter:list-item-prefix[37,39] enter:list-item-value[37,38] exit:list-item-value[37,38] enter:list-item-marker[38,39] exit:list-item-marker[38,39] exit:list-item-prefix[37,39] enter:chunk-text[40,41] enter:data[40,41] exit:data[40,41] exit:chunk-text[40,41] exit:list-item[37,42] exit:list-ordered[37,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Html[0,21] value="<textarea>\n</script>\n"
  children[1]: List[21,25]
    children: ListItem[21,25]
      children: Paragraph[23,25]
        children: Text[23,24] value="a"
  children[2]: List[26,30]
    children: ListItem[26,30]
      children: Paragraph[28,30]
        children: Text[28,29] value="b"
  children[3]: List[31,36] value=1 ordered
    children: ListItem[31,36]
      children: Paragraph[34,36]
        children: Text[34,35] value="c"
  children[4]: List[37,42] value=1 ordered
    children: ListItem[37,42]
      children: Paragraph[40,42]
        children: Text[40,41] value="d"
```

## prints {"mode":"beautify"}: code

```
<textarea>
</script>

- a

+ b

1) c

1. d

```

## prints {"mode":"copy"}: code

```
<textarea>
</script>
- a

+ b

1) c

1. d

```
