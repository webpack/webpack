## tokenizes: tokens

```
enter:block-quote[0,77] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,20] enter:data[15,20] exit:data[15,20] exit:chunk-text[15,20] enter:block-quote-prefix[21,23] exit:block-quote-prefix[21,23] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] enter:block-quote-prefix[30,32] exit:block-quote-prefix[30,32] enter:chunk-text[32,40] enter:data[32,40] exit:data[32,40] exit:chunk-text[32,40] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,76] enter:emphasis[43,50] enter:attention-sequence[43,44] exit:attention-sequence[43,44] enter:chunk-text[44,49] enter:data[44,49] exit:data[44,49] exit:chunk-text[44,49] enter:attention-sequence[49,50] exit:attention-sequence[49,50] exit:emphasis[43,50] enter:data[50,51] exit:data[50,51] enter:link[51,63] enter:label-link[51,57] enter:label-marker[51,52] exit:label-marker[51,52] enter:label-text[52,56] enter:chunk-text[52,56] enter:data[52,56] exit:data[52,56] exit:chunk-text[52,56] exit:label-text[52,56] enter:label-marker[56,57] exit:label-marker[56,57] exit:label-link[51,57] enter:resource[57,63] enter:resource-destination[58,62] exit:resource-destination[58,62] exit:resource[57,63] exit:link[51,63] enter:data[63,64] exit:data[63,64] enter:html-text[64,67] exit:html-text[64,67] enter:data[67,72] exit:data[67,72] enter:html-text[72,76] exit:html-text[72,76] exit:chunk-text[43,76] exit:block-quote[0,77] end=77
```

## parses: tree

```
Root[0,77]
  children: Blockquote[0,77]
    children[0]: List[2,41]
      children: ListItem[2,41]
        children[0]: Paragraph[4,13]
          children[0]: Text[4,5] value="a"
          children[1]: Text[5,6] value="\n"
          children[2]: Text[8,12] value="lazy"
        children[1]: Code[17,41] value="code\n"
    children[1]: Paragraph[43,77]
      children[0]: Emphasis[43,50]
        children: Text[44,49] value="after"
      children[1]: Text[50,51] value=" "
      children[2]: Link[51,63] url[58,62]
        children: Text[52,56] value="link"
      children[3]: Text[63,64] value=" "
      children[4]: Html[64,67] value="<b>"
      children[5]: Text[67,72] value="after"
      children[6]: Html[72,76] value="</b>"
```

## prints {"mode":"beautify"}: code

````
> - a
>   lazy
>   ```
>   code
>   ```
>
> *after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
> - a
> lazy
>   ```
>   code
>      ```
> *after* [link](/url) <b>after</b>

````
