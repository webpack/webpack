## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,19] enter:chunk-text[5,18] enter:data[5,11] exit:data[5,11] enter:character-escape[11,13] exit:character-escape[11,13] enter:data[13,18] exit:data[13,18] exit:chunk-text[5,18] exit:paragraph[5,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Paragraph[0,4]
    children: LinkReference[0,3] name="x" value="x"
      children: Text[1,2] value="x"
  children[1]: Definition[5,19] name="x" value="x" url[10,18]
```

## prints {"mode":"beautify"}: code

```
[x]

[x]: a&amp;amp;b
```

## prints {"mode":"copy"}: code

```
[x]

[x]: a\&amp;b

```
