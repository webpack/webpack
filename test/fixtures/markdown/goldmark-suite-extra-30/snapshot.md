## tokenizes: tokens

```
enter:block-quote[0,18] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,4] enter:data[1,4] exit:data[1,4] exit:chunk-text[1,4] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,9] enter:data[7,9] exit:data[7,9] exit:chunk-text[7,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,14] enter:data[12,14] exit:data[12,14] exit:chunk-text[12,14] enter:block-quote-prefix[15,16] exit:block-quote-prefix[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] exit:block-quote[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Blockquote[0,18]
    children[0]: List[1,5]
      children: ListItem[1,5]
        children: Blockquote[3,5]
    children[1]: Paragraph[7,18]
      children[0]: Text[8,9] value="1"
      children[1]: Text[9,10] value="\n"
      children[2]: Text[13,14] value="2"
      children[3]: Text[14,15] value="\n"
      children[4]: Text[16,17] value="3"
```

## prints {"mode":"beautify"}: code

```
> * >
>
> 1
> 2
> 3
```

## prints {"mode":"copy"}: code

```
>*	>
> 	1
>		2
>3

```
