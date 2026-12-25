## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,45] enter:chunk-text[7,44] enter:data[7,44] exit:data[7,44] exit:chunk-text[7,44] exit:paragraph[7,45] enter:list-ordered[45,57] enter:list-item[45,57] enter:list-item-prefix[45,47] enter:list-item-value[45,46] exit:list-item-value[45,46] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[45,47] enter:chunk-text[48,56] enter:data[48,56] exit:data[48,56] exit:chunk-text[48,56] exit:list-item[45,57] exit:list-ordered[45,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Paragraph[0,6]
    children: LinkReference[0,5] name="foo" value="foo"
      children: Text[1,4] value="foo"
  children[1]: Definition[7,45] name="foo" value="foo" url[14,28] title[30,43]
  children[2]: List[45,57] value=1 ordered
    children: ListItem[45,57]
      children: List[48,57]
        children: ListItem[48,57]
          children: List[50,57] value=2 ordered
            children: ListItem[50,57]
              children: Paragraph[53,57]
                children: Text[53,56] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]

[foo]: /föö "föö"

1. - 2. foo
```

## prints {"mode":"copy"}: code

```
[foo]

[foo]: /f&ouml;&ouml; "f&ouml;&ouml;"
1. - 2. foo

```
