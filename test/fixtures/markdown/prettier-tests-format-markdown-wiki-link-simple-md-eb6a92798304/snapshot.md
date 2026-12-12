## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,1] exit:data[0,1] enter:data[1,39] exit:data[1,39] exit:chunk-text[0,39] exit:paragraph[0,40] end=40
```

## parses: tree

```
Root[0,40]
  children: Paragraph[0,40]
    children: Text[0,39] value="[[A simple wiki link on a single line]]"
```

## prints {"mode":"beautify"}: code

```
[[A simple wiki link on a single line]]
```

## prints {"mode":"copy"}: code

```
[[A simple wiki link on a single line]]

```
