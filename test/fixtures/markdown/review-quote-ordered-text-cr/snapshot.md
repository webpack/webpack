## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[4,6] exit:block-quote-prefix[4,6] enter:chunk-text[6,10] enter:data[6,10] exit:data[6,10] exit:chunk-text[6,10] exit:block-quote[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Blockquote[0,10]
    children: Paragraph[2,10]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[6,10] value="2. b"
```

## prints {"mode":"beautify"}: code

```
"> a\r> 2. b"
```
