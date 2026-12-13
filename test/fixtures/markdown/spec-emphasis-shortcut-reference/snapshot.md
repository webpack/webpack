## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,22] enter:chunk-text[14,21] enter:emphasis[14,20] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,19] enter:data[15,19] exit:data[15,19] exit:chunk-text[15,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[14,20] enter:data[20,21] exit:data[20,21] exit:chunk-text[14,21] exit:paragraph[14,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Definition[0,13] name="foo*" value="foo*" url[8,12]
  children[1]: Paragraph[14,22]
    children[0]: Text[14,15] value="*"
    children[1]: LinkReference[15,21] name="foo*" value="foo*"
      children: Text[16,20] value="foo*"
```

## prints {"mode":"beautify"}: code

```
[foo*]: /url

*[foo*]
```

## prints {"mode":"copy"}: code

```
[foo*]: /url

*[foo*]

```
