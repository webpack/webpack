## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:data[0,9] exit:data[0,9] enter:data[9,25] exit:data[9,25] enter:data[25,32] exit:data[25,32] exit:chunk-text[0,32] exit:paragraph[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:code-indented[34,49] exit:code-indented[34,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,63] enter:chunk-text[50,62] enter:data[50,53] exit:data[50,53] enter:data[53,62] exit:data[53,62] exit:chunk-text[50,62] exit:paragraph[50,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Paragraph[0,33]
    children[0]: Text[0,9] value="footnote "
    children[1]: LinkReference[9,15] name="^baz" value="^baz"
      children: Text[10,14] value="^baz"
    children[2]: Text[15,16] value="\n"
    children[3]: Text[16,32] value="footnote [^quux]"
  children[1]: Code[34,49] value="[^quux]: x\n" indented
  children[2]: Definition[53,63] name="^baz" value="^baz" url[61,62]
```

## prints {"mode":"beautify"}: code

```
footnote [^baz]
footnote [^quux]

    [^quux]: x

[^baz]: x
```

## prints {"mode":"copy"}: code

```
footnote [^baz]
footnote [^quux]

    [^quux]: x

   [^baz]: x

```
