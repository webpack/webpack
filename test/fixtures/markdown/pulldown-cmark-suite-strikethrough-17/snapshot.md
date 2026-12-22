## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,10] exit:data[0,10] enter:character-escape[10,12] exit:character-escape[10,12] enter:character-escape[12,14] exit:character-escape[12,14] enter:data[14,24] exit:data[14,24] exit:chunk-text[0,24] exit:paragraph[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: Paragraph[0,25]
    children[0]: Text[0,10] value="~~This is "
    children[1]: Text[10,12] value="~"
    children[2]: Text[12,14] value="~"
    children[3]: Text[14,24] value="stricken~~"
```

## prints {"mode":"beautify"}: code

```
~~This is \~\~stricken~~
```

## prints {"mode":"copy"}: code

```
~~This is \~\~stricken~~

```
