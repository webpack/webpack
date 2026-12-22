## tokenizes: tokens

```
enter:html-flow[0,18] exit:html-flow[0,18] enter:list-unordered[18,22] enter:list-item[18,22] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[18,22] exit:list-unordered[18,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:list-unordered[23,27] enter:list-item[23,27] enter:list-item-prefix[23,24] enter:list-item-marker[23,24] exit:list-item-marker[23,24] exit:list-item-prefix[23,24] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:list-item[23,27] exit:list-unordered[23,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:list-ordered[28,33] enter:list-item[28,33] enter:list-item-prefix[28,30] enter:list-item-value[28,29] exit:list-item-value[28,29] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[28,30] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] exit:list-item[28,33] exit:list-ordered[28,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:list-ordered[34,39] enter:list-item[34,39] enter:list-item-prefix[34,36] enter:list-item-value[34,35] exit:list-item-value[34,35] enter:list-item-marker[35,36] exit:list-item-marker[35,36] exit:list-item-prefix[34,36] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:list-item[34,39] exit:list-ordered[34,39] end=39
```

## parses: tree

```
Root[0,39]
  children[0]: Html[0,18] value="<style>\n</script>\n"
  children[1]: List[18,22]
    children: ListItem[18,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="a"
  children[2]: List[23,27]
    children: ListItem[23,27]
      children: Paragraph[25,27]
        children: Text[25,26] value="b"
  children[3]: List[28,33] value=1 ordered
    children: ListItem[28,33]
      children: Paragraph[31,33]
        children: Text[31,32] value="c"
  children[4]: List[34,39] value=1 ordered
    children: ListItem[34,39]
      children: Paragraph[37,39]
        children: Text[37,38] value="d"
```

## prints {"mode":"beautify"}: code

```
<style>
</script>

- a

+ b

1) c

1. d

```

## prints {"mode":"copy"}: code

```
<style>
</script>
- a

+ b

1) c

1. d

```
