## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,5] exit:data[0,5] enter:data[5,9] exit:data[5,9] enter:data[9,15] exit:data[9,15] exit:chunk-text[0,15] exit:paragraph[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,34] enter:chunk-text[17,33] enter:data[17,21] exit:data[17,21] enter:data[21,33] exit:data[21,33] exit:chunk-text[17,33] exit:paragraph[17,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Paragraph[0,16]
    children: Text[0,15] value="[foo][ref[bar]]"
  children[1]: Paragraph[17,34]
    children: Text[17,33] value="[ref[bar]]: /uri"
```

## prints {"mode":"beautify"}: code

```
[foo][ref[bar]]

[ref[bar]]: /uri
```

## prints {"mode":"copy"}: code

```
[foo][ref[bar]]

[ref[bar]]: /uri

```
