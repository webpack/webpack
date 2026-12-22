## tokenizes: tokens

```
enter:paragraph[0,84] enter:chunk-text[0,83] enter:data[0,31] exit:data[0,31] enter:data[31,35] exit:data[31,35] enter:character-escape[35,37] exit:character-escape[35,37] enter:data[37,83] exit:data[37,83] exit:chunk-text[0,83] exit:paragraph[0,84] end=84
```

## parses: tree

```
Root[0,84]
  children: Paragraph[0,84]
    children[0]: Text[0,30] value="[^1]: footnote definition text"
    children[1]: Text[30,31] value="\n"
    children[2]: Text[31,35] value="[^1]"
    children[3]: Text[35,37] value=":"
    children[4]: Text[37,83] value=" this is a reference, rather than a definition"
```

## prints {"mode":"beautify"}: code

```
[^1]: footnote definition text
[^1]\: this is a reference, rather than a definition
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^1]: footnote definition text
    [^1]\: this is a reference, rather than a definition
```

## prints {"mode":"copy"}: code

```
[^1]: footnote definition text
[^1]\: this is a reference, rather than a definition

```
