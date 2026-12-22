## tokenizes: tokens

```
enter:block-quote[0,21] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,20] enter:data[16,20] exit:data[16,20] exit:chunk-text[16,20] exit:block-quote[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Blockquote[0,13]
    children: Code[2,13] value="code\n"
  children[1]: Blockquote[14,21]
    children: Paragraph[16,21]
      children: Text[16,20] value="text"
```

## prints {"mode":"beautify"}: code

````
> ```
> code
> ```

> text
````

## prints {"mode":"copy"}: code

````
> ```
> code

> text

````
