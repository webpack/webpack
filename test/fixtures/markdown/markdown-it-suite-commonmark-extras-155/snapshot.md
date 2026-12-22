## tokenizes: tokens

```
enter:list-unordered[0,9] enter:list-item[0,9] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] exit:list-item[0,9] exit:list-unordered[0,9] enter:block-quote[9,17] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] exit:block-quote[9,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: List[0,9]
    children: ListItem[0,9]
      children: Blockquote[3,9]
        children: Paragraph[5,9]
          children: Text[5,8] value="foo"
  children[1]: Blockquote[9,17]
    children: Paragraph[13,17]
      children: Text[13,16] value="bar"
```

## prints {"mode":"beautify"}: code

```
- > foo

> bar
```

## prints {"mode":"copy"}: code

```
 - > foo
  > bar

```
