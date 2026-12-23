## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,2] exit:data[0,2] enter:data[2,10] exit:data[2,10] enter:data[10,14] exit:data[10,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,35] enter:chunk-text[16,34] enter:data[16,27] exit:data[16,27] enter:data[27,34] exit:data[27,34] exit:chunk-text[16,34] exit:paragraph[16,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,15]
    children[0]: Text[0,2] value="a "
    children[1]: LinkReference[2,8] name="^b c" value="^b c"
      children: Text[3,7] value="^b c"
    children[2]: Text[8,10] value=" d"
    children[3]: LinkReference[10,14] name="^e" value="^e"
      children: Text[11,13] value="^e"
  children[1]: Definition[16,27] name="^b c" value="^b c" url[24,26]
  children[2]: Definition[27,35] name="^e" value="^e" url[33,34]
```

## prints {"mode":"beautify"}: code

```
a [^b c] d[^e]

[^b c]: /u

[^e]: f
```

## prints {"mode":"copy"}: code

```
a [^b c] d[^e]

[^b c]: /u
[^e]: f

```
