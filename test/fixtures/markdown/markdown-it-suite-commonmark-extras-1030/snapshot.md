## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,1] exit:data[0,1] enter:data[1,6] exit:data[1,6] enter:code-text[6,12] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] enter:code-text-data[7,11] exit:code-text-data[7,11] enter:code-text-sequence[11,12] exit:code-text-sequence[11,12] exit:code-text[6,12] enter:data[12,14] exit:data[12,14] enter:data[14,15] exit:data[14,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Paragraph[0,16]
    children[0]: Text[0,6] value="![alt "
    children[1]: InlineCode[6,12] value="code"
    children[2]: Text[12,14] value=" x"
    children[3]: Text[14,15] value="`"
```

## prints {"mode":"beautify"}: code

```
![alt `code` x`
```

## prints {"mode":"copy"}: code

```
![alt `code` x`

```
