## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,13] exit:data[0,13] enter:emphasis[13,16] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:attention-sequence[15,16] exit:attention-sequence[15,16] exit:emphasis[13,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,38] enter:chunk-text[18,37] enter:data[18,37] exit:data[18,37] exit:chunk-text[18,37] exit:paragraph[18,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,13] value="] http://x.x "
    children[1]: Emphasis[13,16]
      children: Text[14,15] value="x"
  children[1]: Paragraph[18,38]
    children[0]: Text[18,23] value="|x|x|"
    children[1]: Text[23,24] value="\n"
    children[2]: Text[24,33] value="|---|---|"
    children[3]: Text[33,34] value="\n"
    children[4]: Text[34,37] value="|x|"
```

## prints {"mode":"beautify"}: code

```
] http://x.x *x*

|x|x|
|---|---|
|x|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
] http://x.x *x*

| x | x |
| --- | --- |
| x |  |
```

## prints {"mode":"copy"}: code

```
] http://x.x *x*

|x|x|
|---|---|
|x|

```
