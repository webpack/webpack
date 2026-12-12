## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,6] exit:data[0,6] enter:character-escape[6,8] exit:character-escape[6,8] enter:data[8,34] exit:data[8,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children[0]: Text[0,6] value="\"https"
    children[1]: Text[6,8] value=":"
    children[2]: Text[8,34] value="//developer.mozilla.org\" x"
```

## prints {"mode":"beautify"}: code

```
"https\://developer.mozilla.org" x
```

## prints {"mode":"copy"}: code

```
"https\://developer.mozilla.org" x

```
