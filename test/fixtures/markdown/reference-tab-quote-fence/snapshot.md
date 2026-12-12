## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,13] enter:data[2,5] exit:data[2,5] enter:data[5,13] exit:data[5,13] exit:chunk-text[2,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Code[1,24] name="js" value="x\n" lang[5,7] meta[8,13]
```

## prints {"mode":"beautify"}: code

````
> ```js title
> x
> ```
````

## prints {"mode":"copy"}: code

````
>	```js title
> x
> ```

````
