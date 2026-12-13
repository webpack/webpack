## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,23] exit:data[0,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Text[0,4] value="foo "
    children[1]: Html[4,23] value="<!ELEMENT br EMPTY>"
```

## prints {"mode":"beautify"}: code

```
foo <!ELEMENT br EMPTY>
```

## prints {"mode":"copy"}: code

```
foo <!ELEMENT br EMPTY>

```
