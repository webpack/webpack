## tokenizes: tokens

```
enter:block-quote[0,32] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,20] enter:data[10,20] exit:data[10,20] exit:chunk-text[10,20] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,31] enter:data[24,31] exit:data[24,31] exit:chunk-text[24,31] exit:block-quote[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Blockquote[0,7]
    children: Paragraph[2,7]
      children: Text[3,6] value="foo"
  children[1]: Blockquote[8,21]
    children: Heading[10,21] value=1
      children: Text[13,20] value="heading"
  children[2]: Blockquote[22,32]
    children: Blockquote[24,32]
      children: Code[26,32] value="code\n" indented
```

## prints {"mode":"beautify"}: code

```
> foo

> # heading

> >     code
```

## prints {"mode":"copy"}: code

```
> 	foo

> 	# heading

> > 	code

```
