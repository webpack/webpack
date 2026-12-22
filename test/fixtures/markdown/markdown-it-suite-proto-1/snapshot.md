## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,1] exit:data[0,1] enter:strong[1,10] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] enter:attention-sequence[8,10] exit:attention-sequence[8,10] exit:strong[1,10] enter:data[10,11] exit:data[10,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,31] enter:chunk-text[13,30] enter:data[13,14] exit:data[13,14] enter:strong[14,23] enter:attention-sequence[14,16] exit:attention-sequence[14,16] enter:chunk-text[16,21] enter:data[16,21] exit:data[16,21] exit:chunk-text[16,21] enter:attention-sequence[21,23] exit:attention-sequence[21,23] exit:strong[14,23] enter:data[23,30] exit:data[23,30] exit:chunk-text[13,30] exit:paragraph[13,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,12]
    children: LinkReference[0,11] name="__proto__" value="__proto__"
      children: Strong[1,10] underscore
        children: Text[3,8] value="proto"
  children[1]: Definition[13,31] name="__proto__" value="__proto__" url[26,30]
```

## prints {"mode":"beautify"}: code

```
[__proto__]

[__proto__]: blah
```

## prints {"mode":"copy"}: code

```
[__proto__]

[__proto__]: blah

```
