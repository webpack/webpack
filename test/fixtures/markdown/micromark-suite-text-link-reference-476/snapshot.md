## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,17] exit:data[0,17] enter:data[17,18] exit:data[17,18] enter:character-escape[18,20] exit:character-escape[18,20] enter:data[20,34] exit:data[20,34] exit:chunk-text[0,34] exit:paragraph[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,69] enter:chunk-text[36,69] enter:data[36,50] exit:data[36,50] enter:data[50,53] exit:data[50,53] enter:data[53,55] exit:data[53,55] enter:character-escape[55,57] exit:character-escape[55,57] enter:data[57,61] exit:data[57,61] enter:data[61,64] exit:data[61,64] enter:data[64,69] exit:data[64,69] exit:chunk-text[36,69] exit:paragraph[36,69] end=69
```

## parses: tree

```
Root[0,69]
  children[0]: Definition[0,17] name="+" value="+" url[5,16]
  children[1]: Definition[17,35] name="\\;" value="\\;" url[23,34]
  children[2]: Paragraph[36,69]
    children[0]: Text[36,55] value="Will it link? [a][ "
    children[1]: Text[55,57] value="+"
    children[2]: Text[57,69] value=" ], [b][ ; ]"
```

## prints {"mode":"beautify"}: code

```
[+]: example.com

[\;]: example.com

Will it link? [a][ \+ ], [b][ ; ]
```

## prints {"mode":"copy"}: code

```
[+]: example.com
[\;]: example.com

Will it link? [a][ \+ ], [b][ ; ]
```
