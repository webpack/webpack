## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,17] exit:data[0,17] enter:data[17,18] exit:data[17,18] enter:character-escape[18,20] exit:character-escape[18,20] enter:data[20,34] exit:data[20,34] exit:chunk-text[0,34] exit:paragraph[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,63] enter:chunk-text[36,63] enter:data[36,50] exit:data[36,50] enter:data[50,51] exit:data[50,51] enter:character-escape[51,53] exit:character-escape[51,53] enter:data[53,54] exit:data[53,54] enter:data[54,58] exit:data[54,58] enter:data[58,61] exit:data[58,61] enter:data[61,63] exit:data[61,63] exit:chunk-text[36,63] exit:paragraph[36,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Definition[0,17] name="+" value="+" url[5,16]
  children[1]: Definition[17,35] name="\\;" value="\\;" url[23,34]
  children[2]: Paragraph[36,63]
    children[0]: Text[36,51] value="Will it link? ["
    children[1]: Text[51,53] value="+"
    children[2]: Text[53,63] value="][], [;][]"
```

## prints {"mode":"beautify"}: code

```
[+]: example.com

[\;]: example.com

Will it link? [\+][], [;][]
```

## prints {"mode":"copy"}: code

```
[+]: example.com
[\;]: example.com

Will it link? [\+][], [;][]
```
