## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,17] exit:data[0,17] enter:data[17,18] exit:data[17,18] enter:character-escape[18,20] exit:character-escape[18,20] enter:data[20,34] exit:data[20,34] exit:chunk-text[0,34] exit:paragraph[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,59] enter:chunk-text[36,59] enter:data[36,50] exit:data[36,50] enter:data[50,51] exit:data[50,51] enter:character-escape[51,53] exit:character-escape[51,53] enter:data[53,56] exit:data[53,56] enter:data[56,59] exit:data[56,59] exit:chunk-text[36,59] exit:paragraph[36,59] end=59
```

## parses: tree

```
Root[0,59]
  children[0]: Definition[0,17] name="+" value="+" url[5,16]
  children[1]: Definition[17,35] name="\\;" value="\\;" url[23,34]
  children[2]: Paragraph[36,59]
    children[0]: Text[36,51] value="Will it link? ["
    children[1]: Text[51,53] value="+"
    children[2]: Text[53,59] value="], [;]"
```

## prints {"mode":"beautify"}: code

```
[+]: example.com

[\;]: example.com

Will it link? [\+], [;]
```

## prints {"mode":"copy"}: code

```
[+]: example.com
[\;]: example.com

Will it link? [\+], [;]
```
