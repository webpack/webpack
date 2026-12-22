## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,2] exit:data[0,2] enter:emphasis[2,10] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,9] enter:data[3,6] exit:data[3,6] enter:emphasis[6,9] enter:attention-sequence[6,7] exit:attention-sequence[6,7] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[6,9] exit:chunk-text[3,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[2,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Text[0,2] value="0*"
    children[1]: Emphasis[2,10]
      children[0]: Text[3,6] value="0* "
      children[1]: Emphasis[6,9]
        children: Text[7,8] value="0"
```

## prints {"mode":"beautify"}: code

```
0**0* *0**
```

## prints {"mode":"copy"}: code

```
0**0* *0**

```
