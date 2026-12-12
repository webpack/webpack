## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,24] exit:data[13,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,32] enter:chunk-text[26,31] enter:data[26,31] exit:data[26,31] exit:chunk-text[26,31] exit:paragraph[26,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="~a ~~b~~ c~"
  children[1]: Paragraph[13,25]
    children: Text[13,24] value="~~a ~b~ c~~"
  children[2]: Paragraph[26,32]
    children: Text[26,31] value="H~2~O"
```

## prints {"mode":"beautify"}: code

```
~a ~~b~~ c~

~~a ~b~ c~~

H~2~O
```

## prints {"mode":"copy"}: code

```
~a ~~b~~ c~

~~a ~b~ c~~

H~2~O

```
