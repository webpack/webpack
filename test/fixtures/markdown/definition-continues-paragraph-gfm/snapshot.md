## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,12] exit:data[0,12] enter:data[12,20] exit:data[12,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,31] enter:chunk-text[22,30] enter:data[22,26] exit:data[22,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[22,30] exit:paragraph[22,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:list-unordered[32,80] enter:list-item[32,80] enter:list-item-prefix[32,33] enter:list-item-marker[32,33] exit:list-item-marker[32,33] exit:list-item-prefix[32,33] enter:chunk-text[34,41] enter:data[34,41] exit:data[34,41] exit:chunk-text[34,41] enter:chunk-text[44,56] enter:data[44,48] exit:data[44,48] enter:data[48,56] exit:data[48,56] exit:chunk-text[44,56] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:chunk-text[60,79] enter:data[60,71] exit:data[60,71] enter:data[71,75] exit:data[71,75] enter:data[75,79] exit:data[75,79] exit:chunk-text[60,79] exit:list-item[32,80] exit:list-unordered[32,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Definition[0,8] name="a" value="a" url[5,7]
  children[1]: Definition[12,21] name="^b" value="^b" url[18,20]
  children[2]: Paragraph[22,31]
    children[0]: LinkReference[22,25] name="a" value="a"
      children: Text[23,24] value="a"
    children[1]: Text[25,26] value=" "
    children[2]: LinkReference[26,30] name="^b" value="^b"
      children: Text[27,29] value="^b"
  children[3]: List[32,80]
    children: ListItem[32,80] spread
      children[0]: Definition[34,42] name="c" value="c" url[39,41]
      children[1]: Definition[48,57] name="^d" value="^d" url[54,56]
      children[2]: Paragraph[60,80]
        children[0]: Text[60,71] value="loose item "
        children[1]: LinkReference[71,74] name="c" value="c"
          children: Text[72,73] value="c"
        children[2]: Text[74,75] value=" "
        children[3]: LinkReference[75,79] name="^d" value="^d"
          children: Text[76,78] value="^d"
```

## prints {"mode":"beautify"}: code

```
[a]: /a

[^b]: /b

[a] [^b]

- [c]: /c
  
  [^d]: /d
  
  loose item [c] [^d]
```

## prints {"mode":"copy"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]

- [c]: /c
      [^d]: /d

  loose item [c] [^d]

```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]

- [c]: /c
      [^d]: /d
  
  loose item [c] [^d]
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[a]: /a
    [^b]: /b

[a] [^b]

- [c]: /c
      [^d]: /d
  
  loose item [c] [^d]
```
