## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] enter:data[5,7] exit:data[5,7] enter:data[7,12] exit:data[7,12] enter:data[12,14] exit:data[12,14] enter:data[14,20] exit:data[14,20] enter:data[20,21] exit:data[20,21] enter:code-text[21,36] enter:code-text-sequence[21,28] exit:code-text-sequence[21,28] enter:code-text-data[28,29] exit:code-text-data[28,29] enter:code-text-sequence[29,36] exit:code-text-sequence[29,36] exit:code-text[21,36] exit:chunk-text[0,36] exit:paragraph[0,37] end=37
```

## parses: tree

```````
Root[0,37]
  children: Paragraph[0,37]
    children[0]: Text[0,1] value="q"
    children[1]: Text[1,5] value="````"
    children[2]: Text[5,7] value=" r"
    children[3]: Text[7,12] value="`````"
    children[4]: Text[12,14] value=" a"
    children[5]: Text[14,20] value="``````"
    children[6]: Text[20,21] value=" "
    children[7]: InlineCode[21,36] value="y"
```````

## prints {"mode":"beautify"}: code

```````
q```` r````` a`````` `y`
```````

## prints {"mode":"copy"}: code

````````
q```` r````` a`````` ```````y```````

````````
