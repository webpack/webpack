## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:block-quote[0,10] enter:paragraph[10,18] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:paragraph[10,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote[19,25] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:block-quote[19,25] enter:paragraph[25,33] enter:chunk-text[25,32] enter:data[25,32] exit:data[25,32] exit:chunk-text[25,32] exit:paragraph[25,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:block-quote[34,38] enter:block-quote-prefix[34,36] exit:block-quote-prefix[34,36] enter:chunk-text[36,37] enter:data[36,37] exit:data[36,37] exit:chunk-text[36,37] exit:block-quote[34,38] enter:paragraph[38,43] enter:chunk-text[38,42] enter:data[38,42] exit:data[38,42] exit:chunk-text[38,42] exit:paragraph[38,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Blockquote[0,10]
    children: Heading[2,10] value=1
      children: Text[4,9] value="Title"
  children[1]: Paragraph[10,18]
    children: Text[10,17] value="outside"
  children[2]: Blockquote[19,25]
    children: Code[21,25]
  children[3]: Paragraph[25,33]
    children: Text[25,32] value="outside"
  children[4]: Blockquote[34,43]
    children: Paragraph[36,43]
      children[0]: Text[36,37] value="a"
      children[1]: Text[37,38] value="\n"
      children[2]: Text[38,42] value="lazy"
```

## prints {"mode":"beautify"}: code

````
> # Title

outside

> ```
> ```

outside

> a
> lazy
````

## prints {"mode":"copy"}: code

````
> # Title
outside

> ```
outside

> a
lazy

````
