## tokenizes: tokens

```
enter:paragraph[0,55] enter:chunk-text[0,55] enter:data[0,1] exit:data[0,1] enter:hard-break-trailing[1,4] exit:hard-break-trailing[1,4] enter:data[4,19] exit:data[4,19] enter:hard-break-trailing[19,22] exit:hard-break-trailing[19,22] enter:data[22,30] exit:data[22,30] enter:code-text[30,36] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,35] exit:code-text-data[31,35] enter:code-text-sequence[35,36] exit:code-text-sequence[35,36] exit:code-text[30,36] enter:data[36,37] exit:data[36,37] enter:hard-break-trailing[37,40] exit:hard-break-trailing[37,40] enter:data[40,55] exit:data[40,55] exit:chunk-text[0,55] exit:paragraph[0,55] end=55
```

## parses: tree

```
Root[0,55]
  children: Paragraph[0,55]
    children[0]: Text[0,1] value="A"
    children[1]: Break[1,4]
    children[2]: Text[4,19] value="break line test"
    children[3]: Break[19,22]
    children[4]: Text[22,30] value="Special "
    children[5]: InlineCode[30,36] value="code"
    children[6]: Text[36,37] value="A"
    children[7]: Break[37,40]
    children[8]: Text[40,55] value="break line test"
```

## prints {"mode":"beautify"}: code

```
A\
break line test\
Special `code`A\
break line test
```

## prints {"mode":"copy"}: code

```
A  
break line test  
Special `code`A  
break line test
```
