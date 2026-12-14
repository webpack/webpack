## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,13] exit:data[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children[0]: Text[0,3] value="foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[8,13] value="# bar"
```

## prints {"mode":"beautify"}: code

```
foo
\# bar
```

## prints {"mode":"copy"}: code

```
foo
    # bar

```
