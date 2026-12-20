## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: Text[0,5] value="~a~ b"
```

## prints {"mode":"beautify"}: code

```
~a~ b
```

## prints {"mode":"copy"}: code

```
~a~ b

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children[0]: Delete[0,3]
      children: Text[1,2] value="a"
    children[1]: Text[3,5] value=" b"
```
