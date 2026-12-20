## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,26] enter:chunk-text[13,25] enter:data[13,17] exit:data[13,17] enter:hard-break-trailing[17,20] exit:hard-break-trailing[17,20] enter:data[20,25] exit:data[20,25] exit:chunk-text[13,25] exit:paragraph[13,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,5] value="Hello"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,11] value="world"
  children[1]: Paragraph[13,26]
    children[0]: Text[13,17] value="Hard"
    children[1]: Break[17,20]
    children[2]: Text[20,25] value="break"
```

## prints {"mode":"beautify"}: code

```
Hello
world

Hard\
break
```

## prints {"mode":"copy"}: code

```
Hello
world

Hard  
break

```
