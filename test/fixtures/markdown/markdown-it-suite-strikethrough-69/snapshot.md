## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,19] exit:data[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,45] enter:chunk-text[21,44] enter:data[21,25] exit:data[21,25] enter:strong[25,40] enter:attention-sequence[25,27] exit:attention-sequence[25,27] enter:chunk-text[27,38] enter:data[27,38] exit:data[27,38] exit:chunk-text[27,38] enter:attention-sequence[38,40] exit:attention-sequence[38,40] exit:strong[25,40] enter:data[40,44] exit:data[40,44] exit:chunk-text[21,44] exit:paragraph[21,45] end=45
```

## parses: tree

```
Root[0,45]
  children[0]: Paragraph[0,20]
    children: Text[0,19] value="~~foo ~~bar~~ baz~~"
  children[1]: Paragraph[21,45]
    children[0]: Text[21,25] value="~~f "
    children[1]: Strong[25,40]
      children: Text[27,38] value="o ~~o b~~ a"
    children[2]: Text[40,44] value=" r~~"
```

## prints {"mode":"beautify"}: code

```
~~foo ~~bar~~ baz~~

~~f **o ~~o b~~ a** r~~
```

## prints {"mode":"copy"}: code

```
~~foo ~~bar~~ baz~~

~~f **o ~~o b~~ a** r~~

```
