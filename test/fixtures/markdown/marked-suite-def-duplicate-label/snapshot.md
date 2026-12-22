## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,43] enter:list-item[11,43] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,22] enter:data[13,22] exit:data[13,22] exit:chunk-text[13,22] enter:chunk-text[25,34] enter:data[25,34] exit:data[25,34] exit:chunk-text[25,34] enter:chunk-text[37,42] enter:data[37,42] exit:data[37,42] exit:chunk-text[37,42] exit:list-item[11,43] exit:list-unordered[11,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Definition[0,10] name="foo" value="foo" url[7,9]
  children[1]: List[11,43]
    children: ListItem[11,43]
      children[0]: Definition[13,23] name="foo" value="foo" url[20,22]
      children[1]: Definition[25,35] name="foo" value="foo" url[32,34]
      children[2]: Paragraph[37,43]
        children: LinkReference[37,42] name="foo" value="foo"
          children: Text[38,41] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]: /a

- [foo]: /b
  [foo]: /c
  [foo]
```

## prints {"mode":"copy"}: code

```
[foo]: /a

- [foo]: /b
  [foo]: /c
  [foo]

```
