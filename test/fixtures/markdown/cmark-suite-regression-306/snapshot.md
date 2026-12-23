## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: Paragraph[0,19]
    children[0]: Text[0,1] value="("
    children[1]: Text[1,9] value="￾"
    children[2]: Text[9,17] value="￿"
    children[3]: Text[17,18] value=")"
```

## prints {"mode":"beautify"}: code

```
(&#xFFFE;&#xFFFF;)
```

## prints {"mode":"copy"}: code

```
(&#xFFFE;&#xFFFF;)

```
