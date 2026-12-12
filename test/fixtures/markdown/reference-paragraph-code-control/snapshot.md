## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-indented[3,9] exit:code-indented[3,9] end=9
```

## parses: tree

```
Root[0,9]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="a"
  children[1]: Code[3,9] value="b\n" indented
```

## prints {"mode":"beautify"}: code

```
a

    b
```

## prints {"mode":"copy"}: code

```
a

    b

```
