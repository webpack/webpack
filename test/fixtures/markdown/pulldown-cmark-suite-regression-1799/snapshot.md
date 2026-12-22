## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:link[0,25] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,25] enter:resource-destination[10,13] exit:resource-destination[10,13] enter:resource-title[17,20] exit:resource-title[17,20] exit:resource[6,25] exit:link[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:block-quote[27,61] enter:block-quote-prefix[27,29] exit:block-quote-prefix[27,29] enter:chunk-text[29,37] enter:data[29,37] exit:data[29,37] exit:chunk-text[29,37] enter:block-quote-prefix[38,40] exit:block-quote-prefix[38,40] enter:chunk-text[40,45] enter:data[40,45] exit:data[40,45] exit:chunk-text[40,45] enter:block-quote-prefix[46,48] exit:block-quote-prefix[46,48] enter:chunk-text[48,55] enter:data[48,55] exit:data[48,55] exit:chunk-text[48,55] enter:block-quote-prefix[56,58] exit:block-quote-prefix[56,58] enter:chunk-text[58,60] enter:data[58,60] exit:data[58,60] exit:chunk-text[58,60] exit:block-quote[27,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: Paragraph[0,26]
    children: Link[0,25] url[10,13] title[17,20]
      children: Text[1,5] value="link"
  children[1]: Blockquote[27,61]
    children: Paragraph[29,61]
      children: Link[29,60] url[41,44] title[50,53]
        children: Text[30,34] value="link"
```

## prints {"mode":"beautify"}: code

```
[link](foo "bar")

> [link](foo "bar")
```

## prints {"mode":"copy"}: code

```
[link](	
	foo	
	"bar"	
	)

> [link](	
> 	foo	
> 	"bar"	
> 	)

```
