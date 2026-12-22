## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,7] exit:data[0,7] enter:hard-break-trailing[7,10] exit:hard-break-trailing[7,10] enter:data[10,11] exit:data[10,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,28] enter:chunk-text[13,27] enter:data[13,23] exit:data[13,23] enter:hard-break-trailing[23,26] exit:hard-break-trailing[23,26] enter:data[26,27] exit:data[26,27] exit:chunk-text[13,27] exit:paragraph[13,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,7] value="www.a.b"
    children[1]: Break[7,10]
    children[2]: Text[10,11] value="c"
  children[1]: Paragraph[13,28]
    children[0]: Text[13,23] value="http://a.b"
    children[1]: Break[23,26]
    children[2]: Text[26,27] value="c"
```

## prints {"mode":"beautify"}: code

```
www.a.b\
c

http://a.b\
c
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
www.a.b  
c

http://a.b  
c
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
www.a.b  
c

http://a.b  
c
```

## prints {"mode":"copy"}: code

```
www.a.b  
c

http://a.b  
c

```
