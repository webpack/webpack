## tokenizes: tokens

```
enter:block-quote[0,43] enter:block-quote-prefix[3,5] exit:block-quote-prefix[3,5] enter:chunk-text[5,14] enter:data[5,14] exit:data[5,14] exit:chunk-text[5,14] enter:block-quote-prefix[15,16] exit:block-quote-prefix[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:block-quote-prefix[18,19] exit:block-quote-prefix[18,19] enter:chunk-text[19,28] enter:data[19,28] exit:data[19,28] exit:chunk-text[19,28] enter:chunk-text[29,42] enter:data[29,42] exit:data[29,42] exit:chunk-text[29,42] exit:block-quote[0,43] end=43
```

## parses: tree

```
Root[0,43]
  children: Blockquote[0,43]
    children: Blockquote[5,43]
      children: List[7,43] value=1 ordered
        children: ListItem[7,43] spread
          children[0]: Paragraph[11,15]
            children: Text[11,14] value="one"
          children[1]: Paragraph[25,43]
            children[0]: Text[25,28] value="two"
            children[1]: Text[28,29] value="\n"
            children[2]: Text[30,42] value="foo\tbaz\t\tbim"
```

## prints {"mode":"beautify"}: code

```
> > 1. one
> >    
> >    two
> >    foo	baz		bim
```

## prints {"mode":"copy"}: code

```
   > > 1.  one
>>
>>     two
	foo	baz		bim

```
