## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,43] exit:data[0,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:list-unordered[44,62] enter:list-item[44,50] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,49] enter:data[46,49] exit:data[46,49] exit:chunk-text[46,49] exit:list-item[44,50] enter:list-item[50,56] enter:list-item-prefix[50,51] enter:list-item-marker[50,51] exit:list-item-marker[50,51] exit:list-item-prefix[50,51] enter:chunk-text[52,55] enter:data[52,55] exit:data[52,55] exit:chunk-text[52,55] exit:list-item[50,56] enter:list-item[56,62] enter:list-item-prefix[56,57] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[56,57] enter:chunk-text[58,61] enter:data[58,61] exit:data[58,61] exit:chunk-text[58,61] exit:list-item[56,62] exit:list-unordered[44,62] end=62
```

## parses: tree

```
Root[0,62]
  children[0]: Paragraph[0,44]
    children[0]: Text[1,10] value="abc | def"
    children[1]: Text[10,11] value="\n"
    children[2]: Text[12,21] value="--- | ---"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[23,32] value="bar | foo"
    children[5]: Text[32,33] value="\n"
    children[6]: Text[34,43] value="baz | boo"
  children[1]: List[44,62]
    children[0]: ListItem[44,50]
      children: Paragraph[46,50]
        children: Text[46,49] value="foo"
    children[1]: ListItem[50,56]
      children: Paragraph[52,56]
        children: Text[52,55] value="bar"
    children[2]: ListItem[56,62]
      children: Paragraph[58,62]
        children: Text[58,61] value="baz"
```

## prints {"mode":"beautify"}: code

```
abc | def
--- | ---
bar | foo
baz | boo

- foo
- bar
- baz
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

- foo
- bar
- baz
```

## prints {"mode":"copy"}: code

```
 abc | def
 --- | ---
 bar | foo
 baz | boo
- foo
- bar
- baz

```
