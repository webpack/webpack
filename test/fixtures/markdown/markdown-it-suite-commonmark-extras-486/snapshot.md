## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,1] exit:data[0,1] enter:data[1,7] exit:data[1,7] enter:data[7,8] exit:data[7,8] enter:data[8,9] exit:data[8,9] enter:data[9,10] exit:data[9,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:data[12,22] exit:data[12,22] exit:chunk-text[12,22] exit:paragraph[12,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,11]
    children: Text[0,10] value="![test][[["
  children[1]: Definition[12,23] name="bar" value="bar" url[19,22]
```

## prints {"mode":"beautify"}: code

```
![test][[[

[bar]: 123
```

## prints {"mode":"copy"}: code

```
![test][[[

[bar]: 123

```
