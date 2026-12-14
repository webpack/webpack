## tokenizes: tokens

```
enter:block-quote[0,11] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,11] enter:data[7,11] exit:data[7,11] exit:chunk-text[7,11] exit:block-quote[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Blockquote[0,11]
    children: Paragraph[2,11]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,5] value="\n"
      children[2]: Text[7,11] value="2. b"
```

## prints {"mode":"beautify"}: code

```
"> a\r\n> 2. b"
```
