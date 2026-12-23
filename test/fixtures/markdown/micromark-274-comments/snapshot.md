## tokenizes: tokens

```
enter:paragraph[0,72] enter:chunk-text[0,71] enter:data[0,71] exit:data[0,71] exit:chunk-text[0,71] exit:paragraph[0,72] end=72
```

## parses: tree

```
length 686, sha256 d603950e8b8f2b02
Root[0,72]
  children: Paragraph[0,72]
    children[0]: Text[0,8] value="a <!-- b"
    children[1]: Text[8,9] value="\n"
    children[2]: Text[9,17] value="a <!-- b"
    children[3]: Text[17,18] value
…
[45,53] value="a <!-- b"
    children[11]: Text[53,54] value="\n"
    children[12]: Text[54,62] value="a <!-- b"
    children[13]: Text[62,63] value="\n"
    children[14]: Text[63,71] value="a <!-- b"
```

## prints {"mode":"beautify"}: code

```
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
```

## prints {"mode":"copy"}: code

```
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b
a <!-- b

```
