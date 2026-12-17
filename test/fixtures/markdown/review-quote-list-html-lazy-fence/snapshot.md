## tokenizes: tokens

```
enter:block-quote[0,89] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,14] enter:html-text[8,14] exit:html-text[8,14] exit:chunk-text[8,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,24] enter:html-text[17,24] exit:html-text[17,24] exit:chunk-text[17,24] enter:block-quote-prefix[25,27] exit:block-quote-prefix[25,27] enter:chunk-text[27,32] enter:data[27,32] exit:data[27,32] exit:chunk-text[27,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,41] enter:data[35,41] exit:data[35,41] exit:chunk-text[35,41] enter:block-quote-prefix[42,44] exit:block-quote-prefix[42,44] enter:chunk-text[44,52] enter:data[44,52] exit:data[44,52] exit:chunk-text[44,52] enter:block-quote-prefix[53,55] exit:block-quote-prefix[53,55] enter:chunk-text[55,88] enter:emphasis[55,62] enter:attention-sequence[55,56] exit:attention-sequence[55,56] enter:chunk-text[56,61] enter:data[56,61] exit:data[56,61] exit:chunk-text[56,61] enter:attention-sequence[61,62] exit:attention-sequence[61,62] exit:emphasis[55,62] enter:data[62,63] exit:data[62,63] enter:link[63,75] enter:label-link[63,69] enter:label-marker[63,64] exit:label-marker[63,64] enter:label-text[64,68] enter:chunk-text[64,68] enter:data[64,68] exit:data[64,68] exit:chunk-text[64,68] exit:label-text[64,68] enter:label-marker[68,69] exit:label-marker[68,69] exit:label-link[63,69] enter:resource[69,75] enter:resource-destination[70,74] exit:resource-destination[70,74] exit:resource[69,75] exit:link[63,75] enter:data[75,76] exit:data[75,76] enter:html-text[76,79] exit:html-text[76,79] enter:data[79,84] exit:data[79,84] enter:html-text[84,88] exit:html-text[84,88] exit:chunk-text[55,88] exit:block-quote[0,89] end=89
```

## parses: tree

```
Root[0,89]
  children: Blockquote[0,89]
    children[0]: List[2,53]
      children: ListItem[2,53]
        children[0]: Paragraph[4,25]
          children[0]: Text[4,5] value="a"
          children[1]: Text[5,6] value="\n"
          children[2]: Html[8,14] value="<span>"
          children[3]: Text[14,15] value="\n"
          children[4]: Html[17,24] value="</span>"
        children[1]: Code[29,53] value="code\n"
    children[1]: Paragraph[55,89]
      children[0]: Emphasis[55,62]
        children: Text[56,61] value="after"
      children[1]: Text[62,63] value=" "
      children[2]: Link[63,75] url[70,74]
        children: Text[64,68] value="link"
      children[3]: Text[75,76] value=" "
      children[4]: Html[76,79] value="<b>"
      children[5]: Text[79,84] value="after"
      children[6]: Html[84,88] value="</b>"
```

## prints {"mode":"beautify"}: code

````
> - a
>   <span>
>   </span>
>   ```
>   code
>   ```
>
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
