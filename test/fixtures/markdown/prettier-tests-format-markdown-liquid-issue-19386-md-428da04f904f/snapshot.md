## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,39] exit:data[0,39] exit:chunk-text[0,39] exit:paragraph[0,40] end=40
```

## parses: tree

```
Root[0,40]
  children: Paragraph[0,40]
    children[0]: Text[0,9] value="{{ rule({"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[14,27] value="categories: {"
    children[3]: Text[27,28] value="\n"
    children[4]: Text[32,33] value="}"
    children[5]: Text[33,34] value="\n"
    children[6]: Text[34,39] value="}) }}"
```

## prints {"mode":"beautify"}: code

```
{{ rule({
categories: {
}
}) }}
```

## prints {"mode":"copy"}: code

```
{{ rule({
    categories: {
    }
}) }}

```
