## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,4] exit:data[0,4] enter:character-escape[4,6] exit:character-escape[4,6] enter:data[6,13] exit:data[6,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,23] enter:chunk-text[15,22] enter:data[15,19] exit:data[15,19] enter:character-escape[19,21] exit:character-escape[19,21] enter:data[21,22] exit:data[21,22] exit:chunk-text[15,22] exit:paragraph[15,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Definition[0,14] name="bar\\\\" value="bar\\\\" url[9,13]
  children[1]: Paragraph[15,23]
    children: LinkReference[15,22] name="bar\\\\" value="bar\\\\"
      children[0]: Text[16,19] value="bar"
      children[1]: Text[19,21] value="\\"
```

## prints {"mode":"beautify"}: code

```
[bar\\]: /uri

[bar\\]
```

## prints {"mode":"copy"}: code

```
[bar\\]: /uri

[bar\\]

```
