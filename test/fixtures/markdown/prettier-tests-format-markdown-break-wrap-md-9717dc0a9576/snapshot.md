## tokenizes: tokens

```
enter:paragraph[0,185] enter:chunk-text[0,184] enter:data[0,1] exit:data[0,1] enter:hard-break-trailing[1,4] exit:hard-break-trailing[1,4] enter:data[4,184] exit:data[4,184] exit:chunk-text[0,184] exit:paragraph[0,185] enter:line-ending-blank[185,186] exit:line-ending-blank[185,186] enter:paragraph[186,313] enter:chunk-text[186,312] enter:hard-break-escape[186,188] exit:hard-break-escape[186,188] enter:data[188,312] exit:data[188,312] exit:chunk-text[186,312] exit:paragraph[186,313] end=313
```

## parses: tree

```
Root[0,313]
  children[0]: Paragraph[0,185]
    children[0]: Text[0,1] value="a"
    children[1]: Break[1,4]
    children[2]: Text[5,184] value="very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word"
  children[1]: Paragraph[186,313]
    children[0]: Break[186,188]
    children[1]: Text[188,312] value="word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word"
```

## prints {"mode":"beautify"}: code

```
a\
very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word

\
word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word
```

## prints {"mode":"copy"}: code

```
a  
 very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word

\
word very-very-very-very-very-very-very-very-very-very-long-word very-very-very-very-very-very-very-very-very-very-long-word

```
