## tokenizes: tokens

```
enter:code-indented[0,14] exit:code-indented[0,14] enter:list-ordered[14,26] enter:list-item[14,26] enter:list-item-prefix[14,16] enter:list-item-value[14,15] exit:list-item-value[14,15] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[14,16] enter:chunk-text[17,25] enter:data[17,25] exit:data[17,25] exit:chunk-text[17,25] exit:list-item[14,26] exit:list-ordered[14,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Code[0,14] value="foo\tbaz\t\tbim\n" indented
  children[1]: List[14,26] value=1 ordered
    children: ListItem[14,26]
      children: List[17,26]
        children: ListItem[17,26]
          children: List[19,26] value=2 ordered
            children: ListItem[19,26]
              children: Paragraph[22,26]
                children: Text[22,25] value="foo"
```

## prints {"mode":"beautify"}: code

```
    foo	baz		bim

1. - 2. foo
```

## prints {"mode":"copy"}: code

```
	foo	baz		bim
1. - 2. foo

```
