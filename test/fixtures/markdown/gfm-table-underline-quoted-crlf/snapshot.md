## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,17] enter:line-ending-blank[17,19] exit:line-ending-blank[17,19] enter:paragraph[19,34] enter:chunk-text[19,32] enter:data[19,32] exit:data[19,32] exit:chunk-text[19,32] exit:paragraph[19,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,3] value="[x]"
    children[1]: Text[3,5] value="\n"
    children[2]: Text[9,12] value="-|-"
    children[3]: Text[12,14] value="\n"
    children[4]: Text[14,15] value="b"
  children[1]: Paragraph[19,34]
    children[0]: Text[19,26] value="(c <!--"
    children[1]: Text[26,28] value="\n"
    children[2]: Text[29,32] value="-|-"
```

## prints {"mode":"beautify"}: code

```
[x]\r
-|-\r
b

(c <!--\r
-|-
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[x]\r
    -|-\r
b

(c <!--\r
    -|-
```

## prints {"mode":"copy"}: code

```
[x]\r
    -|-\r
b\r
\r
(c <!--\r
	-|-\r

```
