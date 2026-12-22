## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,19] enter:chunk-text[7,18] enter:data[7,14] exit:data[7,14] enter:data[14,18] exit:data[14,18] exit:chunk-text[7,18] exit:paragraph[7,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:code-indented[20,32] exit:code-indented[20,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,1] value="a"
    children[1]: LinkReference[1,5] name="^1" value="^1"
      children: Text[2,4] value="^1"
  children[1]: Definition[7,19] name="^1" value="^1" url[13,18]
  children[2]: Code[20,32] value="[^2]: c\n" indented
```

## prints {"mode":"beautify"}: code

```
a[^1]

[^1]: b[^2]

    [^2]: c
```

## prints {"mode":"copy"}: code

```
a[^1]

[^1]: b[^2]

    [^2]: c

```
