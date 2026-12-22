## tokenizes: tokens

```
enter:block-quote[0,33] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,16] enter:data[11,16] exit:data[11,16] exit:chunk-text[11,16] enter:block-quote-prefix[17,19] exit:block-quote-prefix[17,19] enter:chunk-text[19,25] enter:data[19,25] exit:data[19,25] exit:chunk-text[19,25] enter:block-quote-prefix[27,29] exit:block-quote-prefix[27,29] enter:chunk-text[29,33] enter:data[29,33] exit:data[29,33] exit:chunk-text[29,33] exit:block-quote[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: Blockquote[0,33]
    children: Code[2,33] name="js" value="first\rsecond\r\nlast" lang[5,7]
```

## prints {"mode":"beautify"}: code

````
> ```js
> first\r> second\r
> last
> ```
````

## prints {"mode":"copy"}: code

````
> ```js\r
> first\r> second\r
> last
````
