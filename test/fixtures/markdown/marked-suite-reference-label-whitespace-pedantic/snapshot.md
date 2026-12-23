## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,13] enter:chunk-text[1,12] enter:data[1,7] exit:data[1,7] enter:data[7,12] exit:data[7,12] exit:chunk-text[1,12] exit:paragraph[1,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,45] enter:chunk-text[14,44] enter:data[14,28] exit:data[14,28] enter:data[28,44] exit:data[28,44] exit:chunk-text[14,44] exit:paragraph[14,45] end=45
```

## parses: tree

```
Root[0,45]
  children[0]: Paragraph[1,13]
    children[0]: LinkReference[1,6] name="a b" value="a b"
      children: Text[2,5] value="a b"
    children[1]: Text[6,7] value=" "
    children[2]: LinkReference[7,12] name="a b" value="a b"
      children: Text[8,11] value="a b"
  children[1]: Definition[14,28] name="a b" value="a b" url[21,27]
  children[2]: Definition[28,45] name="a b" value="a b" url[35,44]
```

## prints {"mode":"beautify"}: code

```
[a b] [a b]

[a b]: /ascii

[a b]: /distinct
```

## prints {"mode":"copy"}: code

```

[a b] [a b]

[a b]: /ascii
[a b]: /distinct

```
