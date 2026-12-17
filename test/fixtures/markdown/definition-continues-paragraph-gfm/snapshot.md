## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,12] exit:data[0,12] enter:data[12,20] exit:data[12,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,31] enter:chunk-text[22,30] enter:data[22,26] exit:data[22,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[22,30] exit:paragraph[22,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Definition[0,8] name="a" value="a" url[5,7]
  children[1]: Definition[12,21] name="^b" value="^b" url[18,20]
  children[2]: Paragraph[22,31]
    children[0]: LinkReference[22,25] name="a" value="a"
      children: Text[23,24] value="a"
    children[1]: Text[25,26] value=" "
    children[2]: LinkReference[26,30] name="^b" value="^b"
      children: Text[27,29] value="^b"
```

## prints {"mode":"beautify"}: code

```
[a]: /a

[^b]: /b

[a] [^b]
```

## prints {"mode":"copy"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]

```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]
```
