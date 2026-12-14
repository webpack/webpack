## tokenizes: tokens

```
enter:block-quote[0,89] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,24] enter:data[17,24] exit:data[17,24] exit:chunk-text[17,24] enter:block-quote-prefix[25,27] exit:block-quote-prefix[25,27] enter:chunk-text[27,32] enter:data[27,32] exit:data[27,32] exit:chunk-text[27,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,41] enter:data[35,41] exit:data[35,41] exit:chunk-text[35,41] enter:block-quote-prefix[42,44] exit:block-quote-prefix[42,44] enter:chunk-text[44,52] enter:data[44,52] exit:data[44,52] exit:chunk-text[44,52] enter:block-quote-prefix[53,55] exit:block-quote-prefix[53,55] enter:chunk-text[55,88] enter:data[55,88] exit:data[55,88] exit:chunk-text[55,88] exit:block-quote[0,89] end=89
```

## parses: tree

````
Root[0,89]
  children: Blockquote[0,89]
    children[0]: List[2,15]
      children: ListItem[2,15]
        children[0]: Paragraph[4,6]
          children: Text[4,5] value="a"
        children[1]: Html[8,15] value="<span>\n"
    children[1]: Html[17,89] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
> - a
> <span>
>
> </span>
>   ```
>   code
>      ```
> *after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
> - a
> <span>
> </span>
>   ```
>   code
>      ```
> *after* [link](/url) <b>after</b>

````
