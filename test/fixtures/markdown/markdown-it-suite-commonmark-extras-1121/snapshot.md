## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,6] exit:data[0,6] enter:hard-break-escape[6,8] exit:hard-break-escape[6,8] enter:data[8,12] exit:data[8,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,31] enter:chunk-text[14,30] enter:data[14,15] exit:data[14,15] enter:data[15,23] exit:data[15,23] enter:hard-break-escape[23,25] exit:hard-break-escape[23,25] enter:data[25,30] exit:data[25,30] exit:chunk-text[14,30] exit:paragraph[14,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,13]
    children[0]: Text[0,6] value="[foo]("
    children[1]: Break[6,8]
    children[2]: Text[8,12] value="bar)"
  children[1]: Paragraph[14,31]
    children[0]: Text[14,23] value="![foo](<a"
    children[1]: Break[23,25]
    children[2]: Text[25,30] value="bar>)"
```

## prints {"mode":"beautify"}: code

```
[foo](\
bar)

![foo](<a\
bar>)
```

## prints {"mode":"copy"}: code

```
[foo](\
bar)

![foo](<a\
bar>)

```
