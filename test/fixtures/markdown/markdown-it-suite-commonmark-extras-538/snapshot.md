## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,20] exit:data[0,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,30] enter:chunk-text[22,29] enter:data[22,29] exit:data[22,29] exit:chunk-text[22,29] exit:paragraph[22,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:code-indented[31,40] exit:code-indented[31,40] end=40
```

## parses: tree

```
Root[0,40]
  children[0]: Definition[0,8] name="r" value="r" url[5,7]
  children[1]: Paragraph[8,21]
    children: Text[12,20] value="indented"
  children[2]: Definition[22,30] name="s" value="s" url[27,29]
  children[3]: Code[31,40] value="code\n" indented
```

## prints {"mode":"beautify"}: code

```
[r]: /u

indented

[s]: /v

    code
```

## prints {"mode":"copy"}: code

```
[r]: /u
    indented

[s]: /v

    code

```
