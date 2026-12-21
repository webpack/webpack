## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,28|22,27] text[28,55] close[55,63|57,62] open[63,70|64,69] text[70,109] close[109,117|111,116] close[117,124|119,123] open[124,130|125,129] text[130,131] end=131
```

## parses: tree

```
Document[0,131]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,117] name="head" name[16,20] content[21,117] startTag[15,21]
      childNodes[0]: Element[21,63] name="style" name[22,27] content[28,55] startTag[21,28] endTag[55,63]
        childNodes: Text[28,55] value=".a::before{content:\"a\\a\nb\"}"
      childNodes[1]: Element[63,117] name="style" name[64,69] content[70,109] startTag[63,70] endTag[109,117]
        childNodes: Text[70,109] value=".hint::after{content:\"{} p{color:red}\"}"
    childNodes[1]: Element[124,131] name="body" name[125,129] content[130,131] startTag[124,130]
      childNodes: Text[130,131] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head><style>.a::before{content:"a\a
b"}</style><style>.hint::after{content:"{} p{color:red}"}</style></head><body
  >x</body
>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><style>.a::before{content:"a\a
b"}</style><style>.hint::after{content:"{} p{color:red}"}</style></head><body>x
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><style>.a::before{content:"a\a
b"}</style><style>.hint::after{content:"{} p{color:red}"}</style></head><body>x</body>
```

## prints {"mergeStyles":true,"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><head><style>.a:before{content:"a\a
b"}.hint:after{content:"{} p{color:red}"}</style></head><body>x</body>
```
