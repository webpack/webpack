## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,1] exit:data[0,1] enter:data[1,4] exit:data[1,4] enter:data[4,5] exit:data[4,5] enter:code-text[5,14] enter:code-text-sequence[5,9] exit:code-text-sequence[5,9] enter:code-text-data[9,10] exit:code-text-data[9,10] enter:code-text-sequence[10,14] exit:code-text-sequence[10,14] exit:code-text[5,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

````
Root[0,15]
  children: Paragraph[0,15]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,4] value="```"
    children[2]: Text[4,5] value=" "
    children[3]: InlineCode[5,14] value="y"
````

## prints {"mode":"beautify"}: code

````
a``` `y`
````

## prints {"mode":"copy"}: code

`````
a``` ````y````

`````
