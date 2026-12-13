## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,26] enter:chunk-text[13,25] enter:data[13,25] exit:data[13,25] exit:chunk-text[13,25] exit:paragraph[13,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,40] enter:chunk-text[27,39] enter:data[27,39] exit:data[27,39] exit:chunk-text[27,39] exit:paragraph[27,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,54] enter:chunk-text[41,53] enter:data[41,53] exit:data[41,53] exit:chunk-text[41,53] exit:paragraph[41,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="a.b-c_d@a.b"
  children[1]: Paragraph[13,26]
    children: Text[13,25] value="a.b-c_d@a.b."
  children[2]: Paragraph[27,40]
    children: Text[27,39] value="a.b-c_d@a.b-"
  children[3]: Paragraph[41,54]
    children: Text[41,53] value="a.b-c_d@a.b_"
```

## prints {"mode":"beautify"}: code

```
a.b-c_d@a.b

a.b-c_d@a.b.

a.b-c_d@a.b-

a.b-c_d@a.b_
```

## prints {"mode":"copy"}: code

```
a.b-c_d@a.b

a.b-c_d@a.b.

a.b-c_d@a.b-

a.b-c_d@a.b_

```
