## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:line-ending-blank[5,8] exit:line-ending-blank[5,8] enter:line-ending-blank[8,11] exit:line-ending-blank[8,11] enter:block-quote[11,12] enter:block-quote-prefix[11,12] exit:block-quote-prefix[11,12] exit:block-quote[11,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: Html[0,5] value="<div\n"
  children[1]: Blockquote[11,12]
```

## prints {"mode":"beautify"}: code

```
<div

>
```

## prints {"mode":"copy"}: code

```
<div
  
  
>
```
