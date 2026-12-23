## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,43] exit:data[0,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:atx-heading[44,52] enter:atx-heading-sequence[44,45] exit:atx-heading-sequence[44,45] enter:atx-heading-text[46,51] enter:chunk-text[46,51] enter:data[46,51] exit:data[46,51] exit:chunk-text[46,51] exit:atx-heading-text[46,51] exit:atx-heading[44,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Paragraph[0,44]
    children[0]: Text[1,10] value="abc | def"
    children[1]: Text[10,11] value="\n"
    children[2]: Text[12,21] value="--- | ---"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[23,32] value="bar | foo"
    children[5]: Text[32,33] value="\n"
    children[6]: Text[34,43] value="baz | boo"
  children[1]: Heading[44,52] value=1
    children: Text[46,51] value="title"
```

## prints {"mode":"beautify"}: code

```
abc | def
--- | ---
bar | foo
baz | boo

# title
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

# title
```

## prints {"mode":"copy"}: code

```
 abc | def
 --- | ---
 bar | foo
 baz | boo
# title

```
