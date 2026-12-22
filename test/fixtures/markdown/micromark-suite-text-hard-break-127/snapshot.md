## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,8] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:hard-break-trailing[3,6] exit:hard-break-trailing[3,6] enter:data[6,8] exit:data[6,8] exit:chunk-text[0,8] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Break[3,6]
    children[2]: Text[6,8] value="bb"
```

## prints {"mode":"beautify"}: code

```
*a*\
bb
```

## prints {"mode":"copy"}: code

```
*a*  
bb
```
