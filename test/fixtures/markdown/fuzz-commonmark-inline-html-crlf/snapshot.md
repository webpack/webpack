## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,18] enter:data[0,7] exit:data[0,7] enter:html-text[7,17] exit:html-text[7,17] enter:data[17,18] exit:data[17,18] exit:chunk-text[0,18] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Text[0,7] value="[link]("
    children[1]: Html[7,17] value="<foo\r\nbar>"
    children[2]: Text[17,18] value=")"
```

## prints {"mode":"beautify"}: code

```
[link](<foo\r
bar>)

```

## prints {"mode":"copy"}: code

```
[link](<foo\r
bar>)\r

```
