## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,2] exit:data[0,2] enter:hard-break-trailing[2,5] exit:hard-break-trailing[2,5] enter:data[5,6] exit:data[5,6] exit:chunk-text[0,6] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children[0]: Text[0,2] value="a\\"
    children[1]: Break[2,5]
    children[2]: Text[5,6] value="b"
```

## prints {"mode":"beautify"}: code

```
a\\\
b
```

## prints {"mode":"copy"}: code

```
a\  
b

```
