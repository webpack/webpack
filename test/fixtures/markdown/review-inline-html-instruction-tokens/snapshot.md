## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,2] exit:data[0,2] enter:html-text[2,12] exit:html-text[2,12] enter:data[12,14] exit:data[12,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Paragraph[0,15]
    children[0]: Text[0,2] value="a "
    children[1]: Html[2,12] value="<?x *b* ?>"
    children[2]: Text[12,14] value=" z"
```

## prints {"mode":"beautify"}: code

```
a <?x *b* ?> z

```
