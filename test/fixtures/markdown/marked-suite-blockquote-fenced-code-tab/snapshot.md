## tokenizes: tokens

```
enter:block-quote[0,42] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,22] enter:data[14,22] exit:data[14,22] exit:chunk-text[14,22] enter:block-quote-prefix[23,25] exit:block-quote-prefix[23,25] enter:chunk-text[25,35] enter:data[25,35] exit:data[25,35] exit:chunk-text[25,35] enter:block-quote-prefix[36,38] exit:block-quote-prefix[36,38] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] exit:block-quote[0,42] end=42
```

## parses: tree

```
Root[0,42]
  children: Blockquote[0,42]
    children: Code[2,42] name="python" value="class P:\n\tname: str\n" lang[5,11]
```

## prints {"mode":"beautify"}: code

````
> ```python
> class P:
> 	name: str
> ```
````

## prints {"mode":"copy"}: code

````
> ```python
> class P:
> 	name: str
> ```

````
