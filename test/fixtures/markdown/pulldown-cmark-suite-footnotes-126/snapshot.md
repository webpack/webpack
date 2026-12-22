## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,6] exit:data[0,6] enter:data[6,11] exit:data[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,24] enter:chunk-text[13,23] enter:data[13,23] exit:data[13,23] exit:chunk-text[13,23] exit:paragraph[13,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,37] enter:chunk-text[25,36] enter:data[25,33] exit:data[25,33] enter:hard-break-escape[33,35] exit:hard-break-escape[33,35] enter:data[35,36] exit:data[35,36] exit:chunk-text[25,36] exit:paragraph[25,37] end=37
```

## parses: tree

```
Root[0,37]
  children[0]: Paragraph[0,12]
    children[0]: LinkReference[0,5] name="^ab" value="^ab"
      children: Text[1,4] value="^ab"
    children[1]: Text[5,6] value=" "
    children[2]: LinkReference[6,11] name="^cd" value="^cd"
      children: Text[7,10] value="^cd"
  children[1]: Definition[13,22] name="^ab" value="^ab" url[20,21]
  children[2]: Paragraph[22,24]
    children: Text[22,23] value="b"
  children[3]: Definition[25,35] name="^cd" value="^cd" url[32,34]
  children[4]: Paragraph[35,37]
    children: Text[35,36] value="d"
```

## prints {"mode":"beautify"}: code

```
[^ab] [^cd]

[^ab]: a

b

[^cd]: c\\

d
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^ab] [^cd]

[^ab]: a
    b

[^cd]: c\
    d
```

## prints {"mode":"copy"}: code

```
[^ab] [^cd]

[^ab]: a
b

[^cd]: c\
d

```
