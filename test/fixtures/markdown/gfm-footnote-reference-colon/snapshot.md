## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,6] exit:data[0,6] enter:data[6,13] exit:data[6,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,33] enter:chunk-text[15,32] enter:emphasis[15,18] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[15,18] enter:hard-break-trailing[18,21] exit:hard-break-trailing[18,21] enter:data[21,25] exit:data[21,25] enter:data[25,32] exit:data[25,32] exit:chunk-text[15,32] exit:paragraph[15,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,44] enter:chunk-text[34,43] enter:data[34,36] exit:data[34,36] enter:data[36,43] exit:data[36,43] exit:chunk-text[34,43] exit:paragraph[34,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:paragraph[45,53] enter:chunk-text[45,52] enter:data[45,52] exit:data[45,52] exit:chunk-text[45,52] exit:paragraph[45,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,1] value="b"
    children[1]: Text[1,2] value="\n"
    children[2]: LinkReference[6,10] name="^1" value="^1"
      children: Text[7,9] value="^1"
    children[3]: Text[10,13] value=": c"
  children[1]: Paragraph[15,33]
    children[0]: Emphasis[15,18]
      children: Text[16,17] value="d"
    children[1]: Break[18,21]
    children[2]: LinkReference[25,29] name="^1" value="^1"
      children: Text[26,28] value="^1"
    children[3]: Text[29,32] value=": e"
  children[2]: Paragraph[34,44]
    children[0]: Text[34,36] value="f "
    children[1]: LinkReference[36,40] name="^1" value="^1"
      children: Text[37,39] value="^1"
    children[2]: Text[40,43] value=": g"
  children[3]: Definition[45,53] name="^1" value="^1" url[51,52]
```

## prints {"mode":"beautify"}: code

```
b
[^1]: c

*d*  
[^1]: e

f [^1]: g

[^1]: h
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
b
    [^1]: c

*d*  
    [^1]: e

f [^1]: g

[^1]: h
```

## prints {"mode":"copy"}: code

```
b
    [^1]: c

*d*  
    [^1]: e

f [^1]: g

[^1]: h

```
