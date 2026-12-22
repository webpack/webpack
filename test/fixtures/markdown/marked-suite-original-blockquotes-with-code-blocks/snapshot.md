## tokenizes: tokens

```
enter:block-quote[0,135] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,32] enter:data[16,32] exit:data[16,32] exit:chunk-text[16,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,59] enter:data[35,59] exit:data[35,59] exit:chunk-text[35,59] enter:block-quote-prefix[60,62] exit:block-quote-prefix[60,62] enter:chunk-text[62,67] enter:data[62,67] exit:data[62,67] exit:chunk-text[62,67] enter:block-quote-prefix[68,70] exit:block-quote-prefix[68,70] enter:block-quote-prefix[71,73] exit:block-quote-prefix[71,73] enter:chunk-text[73,76] enter:data[73,76] exit:data[73,76] exit:chunk-text[73,76] enter:block-quote-prefix[77,79] exit:block-quote-prefix[77,79] enter:block-quote-prefix[80,82] exit:block-quote-prefix[80,82] enter:chunk-text[82,98] enter:data[82,98] exit:data[82,98] exit:chunk-text[82,98] enter:block-quote-prefix[99,101] exit:block-quote-prefix[99,101] enter:chunk-text[101,126] enter:data[101,126] exit:data[101,126] exit:chunk-text[101,126] enter:block-quote-prefix[127,129] exit:block-quote-prefix[127,129] enter:chunk-text[129,134] enter:data[129,134] exit:data[129,134] exit:chunk-text[129,134] exit:block-quote[0,135] end=135
```

## parses: tree

```
Root[0,135]
  children: Blockquote[0,135]
    children[0]: Paragraph[2,11]
      children: Text[2,10] value="Example:"
    children[1]: Code[16,68] value="sub status {\n    print \"working\";\n}\n" indented
    children[2]: Paragraph[73,77]
      children: Text[73,76] value="Or:"
    children[3]: Code[82,135] value="sub status {\n    return \"working\";\n}\n" indented
```

## prints {"mode":"beautify"}: code

```
> Example:
>
>     sub status {
>         print "working";
>     }
>
> Or:
>
>     sub status {
>         return "working";
>     }
```

## prints {"mode":"copy"}: code

```
> Example:
> 
>     sub status {
>         print "working";
>     }
> 
> Or:
> 
>     sub status {
>         return "working";
>     }

```
