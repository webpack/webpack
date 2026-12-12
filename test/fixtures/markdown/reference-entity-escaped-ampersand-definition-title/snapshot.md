## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,25] enter:chunk-text[5,24] enter:data[5,16] exit:data[5,16] enter:character-escape[16,18] exit:character-escape[16,18] enter:data[18,24] exit:data[18,24] exit:chunk-text[5,24] exit:paragraph[5,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,4]
    children: LinkReference[0,3] name="x" value="x"
      children: Text[1,2] value="x"
  children[1]: Definition[5,25] name="x" value="x" url[10,13] title[15,23]
```

## prints {"mode":"beautify"}: code

```
[x]

[x]: url "a&amp;amp;b"
```

## prints {"mode":"copy"}: code

```
[x]

[x]: url "a\&amp;b"

```
