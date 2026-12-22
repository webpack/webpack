## tokenizes: tokens

```
enter:paragraph[0,76] enter:chunk-text[0,75] enter:data[0,8] exit:data[0,8] enter:data[8,15] exit:data[8,15] enter:data[15,26] exit:data[15,26] enter:data[26,37] exit:data[26,37] enter:data[37,48] exit:data[37,48] enter:data[48,53] exit:data[48,53] enter:html-text[53,56] exit:html-text[53,56] enter:data[56,57] exit:data[56,57] enter:data[57,62] exit:data[57,62] enter:html-text[62,65] exit:html-text[62,65] enter:data[65,75] exit:data[65,75] exit:chunk-text[0,75] exit:paragraph[0,76] end=76
```

## parses: tree

```
Root[0,76]
  children[0]: Definition[0,8] name="a" value="a" url[6,6]
  children[1]: Definition[8,15] name="a" value="a" url[13,14]
  children[2]: Definition[15,26] name="a" value="a" url[20,21] title[23,24]
  children[3]: Definition[26,37] name="a" value="a" url[31,32] title[34,35]
  children[4]: Definition[37,48] name="a" value="a" url[42,43] title[45,46]
  children[5]: Definition[48,57] name="a" value="a" url[54,55]
  children[6]: Definition[57,76] name="a" value="a" url[63,64] title[67,74]
```

## prints {"mode":"beautify"}: code

```
[a]: <>

[a]: b

[a]: b "c"

[a]: b "c"

[a]: b "c"

[a]: b

[a]: b "&#10;c d&#10;e"
```

## prints {"mode":"copy"}: code

```
[a]: <>
[a]: b
[a]: b "c"
[a]: b 'c'
[a]: b (c)
[a]: <b>
[a]: <b> '
c d
 e'

```
