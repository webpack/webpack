## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:data[0,7] exit:data[0,7] enter:autolink[7,25] enter:autolink-email[8,24] exit:autolink-email[8,24] exit:autolink[7,25] enter:character-escape[25,27] exit:character-escape[25,27] exit:chunk-text[0,27] exit:paragraph[0,28] end=28
```

## parses: tree

```
Root[0,28]
  children: Paragraph[0,28]
    children[0]: Text[0,7] value="email: "
    children[1]: Link[7,25] autolink email url[8,24]
      children: Text[8,24] value="john@example.com"
    children[2]: Text[25,27] value="_"
```

## prints {"mode":"beautify"}: code

```
email: <john@example.com>\_
```

## prints {"mode":"copy"}: code

```
email: <john@example.com>\_

```
