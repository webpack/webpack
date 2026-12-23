## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,7] exit:data[0,7] enter:emphasis[7,14] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[7,14] enter:data[14,16] exit:data[14,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children[0]: Text[0,7] value="0* www."
    children[1]: Emphasis[7,14]
      children: Text[8,13] value="&a; a"
    children[2]: Text[14,16] value="a*"
```

## prints {"mode":"beautify"}: code

```
0* www.*&a; a*a*
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
0* [www](http://www).*&a; a*a*
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
0* [www](http://www).*&a; a*a*
```

## prints {"mode":"copy"}: code

```
0* www.*&a; a*a*

```
