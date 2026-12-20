## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,4] exit:data[0,4] enter:character-escape[4,6] exit:character-escape[4,6] enter:data[6,23] exit:data[6,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Text[0,4] value="<foo"
    children[1]: Text[4,6] value="+"
    children[2]: Text[6,23] value="@bar.example.com>"
```

## prints {"mode":"beautify"}: code

```
<foo\+@bar.example.com>
```

## prints {"mode":"copy"}: code

```
<foo\+@bar.example.com>

```
