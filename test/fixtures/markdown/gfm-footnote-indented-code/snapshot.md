## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,26] enter:chunk-text[7,25] enter:data[7,25] exit:data[7,25] exit:chunk-text[7,25] exit:paragraph[7,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:code-indented[27,36] exit:code-indented[27,36] end=36
```

## parses: tree

```
Root[0,36]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,1] value="a"
    children[1]: LinkReference[1,5] name="^1" value="^1"
      children: Text[2,4] value="^1"
  children[1]: Definition[7,26] name="^1" value="^1" url[21,25]
  children[2]: Code[27,36] value="text\n" indented
```

## prints {"mode":"beautify"}: code

```
a[^1]

[^1]: code

    text
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a[^1]

[^1]:
        code

    text
```

## prints {"mode":"copy"}: code

```
a[^1]

[^1]:
        code

    text

```
