## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,42] enter:chunk-text[18,41] enter:data[18,30] exit:data[18,30] enter:html-text[30,35] exit:html-text[30,35] enter:data[35,41] exit:data[35,41] exit:chunk-text[18,41] exit:paragraph[18,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Definition[0,8] name="a" value="a" url[5,7]
  children[1]: Paragraph[8,17]
    children: Text[12,16] value="## b"
  children[2]: Definition[18,26] name="c" value="c" url[23,25]
  children[3]: Paragraph[26,42]
    children[0]: Html[30,35] value="<div>"
    children[1]: Text[35,36] value="\n"
    children[2]: Text[40,41] value="d"
```

## prints {"mode":"beautify"}: code

```
[a]: /u

\#\# b

[c]: /v
    <div>
d

```

## prints {"mode":"copy"}: code

```
[a]: /u
    ## b

[c]: /v
    <div>
    d

```
