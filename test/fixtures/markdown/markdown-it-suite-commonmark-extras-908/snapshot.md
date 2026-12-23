## tokenizes: tokens

```
enter:atx-heading[0,13] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,10] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] exit:atx-heading-text[2,10] exit:atx-heading[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:setext-heading[14,29] enter:chunk-text[14,26] enter:data[14,26] exit:data[14,26] exit:chunk-text[14,26] enter:setext-heading-line[27,29] exit:setext-heading-line[27,29] exit:setext-heading[14,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,43] enter:chunk-text[30,42] enter:data[30,42] exit:data[30,42] exit:chunk-text[30,42] exit:paragraph[30,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Heading[0,13] value=1
    children: Text[2,10] value="　U+3000　"
  children[1]: Heading[14,29] value=1 setext
    children: Text[16,24] value="　U+3000　"
  children[2]: Paragraph[30,43]
    children: Text[32,40] value="　U+3000　"
```

## prints {"mode":"beautify"}: code

```
# 　U+3000　

　U+3000　
===

　U+3000　
```

## prints {"mode":"copy"}: code

```
# 　U+3000　  

  　U+3000　  
=

  　U+3000　  

```
