## tokenizes: tokens

```
enter:block-quote[0,9] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:block-quote-prefix[6,7] exit:block-quote-prefix[6,7] enter:block-quote-prefix[8,9] exit:block-quote-prefix[8,9] exit:block-quote[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Blockquote[0,9]
    children: Html[1,9] value="<!--\n\n"
```

## prints {"mode":"beautify"}: code

```
> <!--
>
>
```

## prints {"mode":"copy"}: code

```
><!--
>
>
```
