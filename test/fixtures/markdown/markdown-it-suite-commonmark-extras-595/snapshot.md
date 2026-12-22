## tokenizes: tokens

```
enter:setext-heading[0,33] enter:chunk-text[0,28] enter:data[0,12] exit:data[0,12] enter:data[12,28] exit:data[12,28] exit:chunk-text[0,28] enter:setext-heading-line[29,33] exit:setext-heading-line[29,33] exit:setext-heading[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,42] enter:chunk-text[34,41] enter:data[34,38] exit:data[34,38] enter:data[38,41] exit:data[38,41] exit:chunk-text[34,41] exit:paragraph[34,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Definition[0,8] name="r" value="r" url[5,7]
  children[1]: Definition[12,20] name="s" value="s" url[17,19]
  children[2]: Heading[20,33] value=1 setext
    children: Text[24,28] value="text"
  children[3]: Paragraph[34,42]
    children[0]: LinkReference[34,37] name="r" value="r"
      children: Text[35,36] value="r"
    children[1]: Text[37,38] value=" "
    children[2]: LinkReference[38,41] name="s" value="s"
      children: Text[39,40] value="s"
```

## prints {"mode":"beautify"}: code

```
[r]: /u

[s]: /v

text
===

[r] [s]
```

## prints {"mode":"copy"}: code

```
[r]: /u
    [s]: /v
    text
===

[r] [s]

```
