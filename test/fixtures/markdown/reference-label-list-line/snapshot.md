## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,24] exit:data[13,24] exit:chunk-text[13,24] exit:paragraph[13,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,12]
    children: LinkReference[0,11] name="a - b" value="a\n- b"
      children[0]: Text[1,2] value="a"
      children[1]: Text[2,3] value="\n"
      children[2]: Text[7,10] value="- b"
  children[1]: Definition[13,25] name="a - b" value="a - b" url[22,24]
```

## prints {"mode":"beautify"}: code

```
[a
    - b]

[a - b]: /u
```

## prints {"mode":"copy"}: code

```
[a
    - b]

[a - b]: /u

```
