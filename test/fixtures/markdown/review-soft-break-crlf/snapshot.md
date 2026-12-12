## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:block-quote[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Blockquote[0,10]
    children: Paragraph[2,10]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,5] value="\n"
      children[2]: Text[7,8] value="b"
```

## prints {"mode":"beautify"}: code

```
"> a\r\n> b"
```

## prints {"mode":"copy"}: code

```
"> a\r\n> b\r\n"
```
