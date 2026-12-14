## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:paragraph[3,5] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:paragraph[3,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:block-quote[6,10] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:block-quote[6,10] end=10
```

## parses: tree

```
Root[0,10]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="a"
  children[1]: Paragraph[3,5]
    children: Text[3,4] value="b"
  children[2]: Blockquote[6,10]
    children: Paragraph[8,10]
      children: Text[8,9] value="c"
```

## prints {"mode":"beautify"}: code

```
a

b

> c
```

## prints {"mode":"copy"}: code

```
a

b

> c

```
