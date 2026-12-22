## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,6] exit:data[0,6] enter:character-escape[6,8] exit:character-escape[6,8] enter:data[8,14] exit:data[8,14] enter:character-escape[14,16] exit:character-escape[14,16] enter:character-escape[16,18] exit:character-escape[16,18] enter:data[18,19] exit:data[18,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,24] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:paragraph[21,24] end=24
```

## parses: tree

```
Root[0,24]
  children[0]: Definition[0,20] name="x" value="x" url[6,18]
  children[1]: Paragraph[21,24]
    children: LinkReference[21,24] name="x" value="x"
      children: Text[22,23] value="x"
```

## prints {"mode":"beautify"}: code

```
[x]: <\> +\>>

[x]
```

## prints {"mode":"copy"}: code

```
[x]: <\>&#x20;\+\>>

[x]
```
