## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,3] exit:data[0,3] enter:hard-break-trailing[3,6] exit:hard-break-trailing[3,6] enter:data[6,14] exit:data[6,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,30] enter:chunk-text[16,29] enter:data[16,19] exit:data[16,19] enter:hard-break-escape[19,21] exit:hard-break-escape[19,21] enter:data[21,29] exit:data[21,29] exit:chunk-text[16,29] exit:paragraph[16,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,42] enter:chunk-text[31,41] enter:data[31,34] exit:data[31,34] enter:hard-break-trailing[34,37] exit:hard-break-trailing[34,37] enter:data[37,41] exit:data[37,41] exit:chunk-text[31,41] exit:paragraph[31,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,57] enter:chunk-text[43,56] enter:data[43,46] exit:data[43,46] enter:hard-break-trailing[46,49] exit:hard-break-trailing[46,49] enter:data[49,56] exit:data[49,56] exit:chunk-text[43,56] exit:paragraph[43,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,67] enter:chunk-text[58,66] enter:data[58,66] exit:data[58,66] exit:chunk-text[58,66] exit:paragraph[58,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,76] enter:chunk-text[68,75] enter:data[68,75] exit:data[68,75] exit:chunk-text[68,75] exit:paragraph[68,76] end=76
```

## parses: tree

```
Root[0,76]
  children[0]: Paragraph[0,15]
    children[0]: Text[0,3] value="foo"
    children[1]: Break[3,6]
    children[2]: Text[11,14] value="bar"
  children[1]: Paragraph[16,30]
    children[0]: Text[16,19] value="foo"
    children[1]: Break[19,21]
    children[2]: Text[26,29] value="bar"
  children[2]: Paragraph[31,42]
    children[0]: Text[31,34] value="foo"
    children[1]: Break[34,37]
    children[2]: Text[38,41] value="bar"
  children[3]: Paragraph[43,57]
    children[0]: Text[43,46] value="foo"
    children[1]: Break[46,49]
    children[2]: Text[53,56] value="bar"
  children[4]: Paragraph[58,67]
    children[0]: Text[58,61] value="foo"
    children[1]: Text[61,62] value="\n"
    children[2]: Text[63,66] value="bar"
  children[5]: Paragraph[68,76]
    children[0]: Text[68,71] value="foo"
    children[1]: Text[71,72] value="\n"
    children[2]: Text[72,75] value="bar"
```

## prints {"mode":"beautify"}: code

```
foo\
bar

foo\
bar

foo\
bar

foo\
bar

foo
bar

foo
bar
```

## prints {"mode":"copy"}: code

```
foo  
     bar

foo\
     bar

foo  
	bar

foo  
  	 bar

foo
	bar

foo
bar

```
