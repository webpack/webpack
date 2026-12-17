## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: Paragraph[0,26]
    children[0]: Text[0,15] value="[x](/url (first"
    children[1]: Text[15,16] value="\n"
    children[2]: Text[16,25] value="(second))"
```

## prints {"mode":"beautify"}: code

```
[x](/url (first
(second))
```

## prints {"mode":"copy"}: code

```
[x](/url (first
(second))

```
