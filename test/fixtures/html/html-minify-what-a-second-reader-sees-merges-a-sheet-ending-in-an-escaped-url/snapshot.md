## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,28|22,27] text[28,40] close[40,48|42,47] open[48,55|49,54] text[55,94] close[94,102|96,101] close[102,109|104,108] open[109,115|110,114] text[115,116] end=116
```

## parses: tree

```
Document[0,116]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,102] name="head" name[16,20] content[21,102] startTag[15,21]
      childNodes[0]: Element[21,48] name="style" name[22,27] content[28,40] startTag[21,28] endTag[40,48]
        childNodes: Text[28,40] value="\\75rl(x\"y){}"
      childNodes[1]: Element[48,102] name="style" name[49,54] content[55,94] startTag[48,55] endTag[94,102]
        childNodes: Text[55,94] value=".hint::after{content:\"{} p{color:red}\"}"
    childNodes[1]: Element[109,116] name="body" name[110,114] content[115,116] startTag[109,115]
      childNodes: Text[115,116] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><style>\75rl(x"y){}</style
  ><style>.hint::after{content:"{} p{color:red}"}</style></head
><body>x</body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><style>\75rl(x"y){}</style><style>.hint::after{content:"{} p{color:red}"}</style></head><body>x
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><style>\75rl(x"y){}</style><style>.hint::after{content:"{} p{color:red}"}</style></head><body>x</body>
```

## prints {"mergeStyles":true,"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><head><style>.hint:after{content:"{} p{color:red}"}</style></head><body>x</body>
```
