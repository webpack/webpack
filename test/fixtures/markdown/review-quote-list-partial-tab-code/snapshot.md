## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,15] enter:data[1,15] exit:data[1,15] exit:chunk-text[1,15] exit:block-quote[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Blockquote[0,16]
    children: List[1,16]
      children: ListItem[1,16]
        children: Code[2,16] value="*literal*\n" indented
```

## prints {"mode":"beautify"}: code

```
> -     *literal*
```

## prints {"mode":"copy"}: code

```
>-	   *literal*

```
