## tokenizes: tokens

```
enter:list-unordered[0,43] enter:list-item[0,43] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,28] enter:data[2,28] exit:data[2,28] exit:chunk-text[2,28] enter:chunk-text[29,36] enter:data[29,30] exit:data[29,30] enter:data[30,36] exit:data[30,36] exit:chunk-text[29,36] enter:chunk-text[37,42] enter:data[37,42] exit:data[37,42] exit:chunk-text[37,42] exit:list-item[0,43] exit:list-unordered[0,43] end=43
```

## parses: tree

```
Root[0,43]
  children: List[0,43]
    children: ListItem[0,43]
      children[0]: Definition[2,37] name="foo" value="foo" url[9,28] title[30,35]
      children[1]: Paragraph[37,43]
        children: LinkReference[37,42] name="foo" value="foo"
          children: Text[38,41] value="foo"
```

## prints {"mode":"beautify"}: code

```
- [foo]: https://example.com "[foo]"
  [foo]
```

## prints {"mode":"copy"}: code

```
- [foo]: https://example.com
'[foo]'
[foo]

```
