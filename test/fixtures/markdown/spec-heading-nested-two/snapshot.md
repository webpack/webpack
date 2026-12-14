## tokenizes: tokens

```
enter:atx-heading[0,10] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,9] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:atx-heading-text[2,9] exit:atx-heading[0,10] enter:list-unordered[10,19] enter:list-item[10,19] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] exit:list-item[10,19] exit:list-unordered[10,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Heading[0,10] value=1
    children: Text[2,9] value="heading"
  children[1]: List[10,19]
    children: ListItem[10,19]
      children: List[12,19] value=2 ordered
        children: ListItem[12,19]
          children: Paragraph[15,19]
            children: Text[15,18] value="foo"
```

## prints {"mode":"beautify"}: code

```
# heading

- 2. foo
```

## prints {"mode":"copy"}: code

```
# heading
- 2. foo

```
