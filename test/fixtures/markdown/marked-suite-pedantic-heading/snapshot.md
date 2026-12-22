## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,10] enter:chunk-text[5,9] enter:data[5,9] exit:data[5,9] exit:chunk-text[5,9] exit:paragraph[5,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,19] enter:chunk-text[11,18] enter:data[11,18] exit:data[11,18] exit:chunk-text[11,18] exit:paragraph[11,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,28] enter:chunk-text[20,27] enter:data[20,27] exit:data[20,27] exit:chunk-text[20,27] exit:paragraph[20,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:atx-heading[29,35] enter:atx-heading-sequence[30,31] exit:atx-heading-sequence[30,31] enter:atx-heading-text[32,34] enter:chunk-text[32,34] enter:data[32,34] exit:data[32,34] exit:chunk-text[32,34] exit:atx-heading-text[32,34] exit:atx-heading[29,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="#h1"
  children[1]: Paragraph[5,10]
    children: Text[5,9] value="#h1#"
  children[2]: Paragraph[11,19]
    children: Text[11,18] value="#h1 # #"
  children[3]: Paragraph[20,28]
    children: Text[20,27] value="#h1####"
  children[4]: Heading[29,35] value=1
    children: Text[32,34] value="h1"
```

## prints {"mode":"beautify"}: code

```
#h1

#h1#

#h1 # #

#h1####

# h1
```

## prints {"mode":"copy"}: code

```
#h1

#h1#

#h1 # #

#h1####

 # h1

```
