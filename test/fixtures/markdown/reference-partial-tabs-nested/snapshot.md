## tokenizes: tokens

```
enter:block-quote[0,37] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,20] enter:data[13,15] exit:data[13,15] enter:data[15,18] exit:data[15,18] enter:data[18,20] exit:data[18,20] exit:chunk-text[13,20] enter:block-quote-prefix[21,23] exit:block-quote-prefix[21,23] enter:chunk-text[23,28] enter:data[23,28] exit:data[23,28] exit:chunk-text[23,28] enter:block-quote-prefix[29,31] exit:block-quote-prefix[29,31] enter:chunk-text[31,36] enter:data[31,33] exit:data[31,33] enter:data[33,36] exit:data[33,36] exit:chunk-text[31,36] exit:block-quote[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: Blockquote[0,37]
    children: List[2,37]
      children: ListItem[2,37] spread
        children[0]: Code[4,9] value="foo\n" indented
        children[1]: Code[15,37] name="js" value="bar\n" lang[18,20]
```

## prints {"mode":"beautify"}: code

````
> -     foo
>   
>   ```js
>   bar
>   ```
````

## prints {"mode":"copy"}: code

````
> -		foo
>
>   ```js
>   bar
>   ```

````
