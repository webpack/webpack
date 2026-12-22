## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:data[0,34] exit:data[0,34] exit:chunk-text[0,34] exit:paragraph[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,122] enter:chunk-text[36,121] enter:data[36,121] exit:data[36,121] exit:chunk-text[36,121] exit:paragraph[36,122] end=122
```

## parses: tree

```
length 421, sha256 c658697172b06312
Root[0,122]
  children[0]: Paragraph[0,35]
    children: Text[0,34] value="a                                x"
  children[1]: Paragraph[36,122]
    children[0]: Text[36,74] value="| a                 
…
   children[1]: Text[74,75] value="\n"
    children[2]: Text[75,82] value="| --- |"
    children[3]: Text[82,83] value="\n"
    children[4]: Text[83,121] value="| b                                y |"
```

## prints {"mode":"beautify"}: code

```
a                                x

| a                                x |
| --- |
| b                                y |
```

## prints {"mode":"copy"}: code

```
a                                x

| a                                x |
| --- |
| b                                y |

```
