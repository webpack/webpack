## tokenizes: tokens

```
length 7006, sha256 3847914d66e896db
enter:paragraph[0,132] enter:chunk-text[0,131] enter:strong[0,131] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,129] enter:strong[2,129] enter:attention-sequence[2,4] 
…
n-sequence[127,129] exit:strong[2,129] exit:chunk-text[2,129] enter:attention-sequence[129,131] exit:attention-sequence[129,131] exit:strong[0,131] exit:chunk-text[0,131] exit:paragraph[0,132] end=132
```

## parses: tree

```
length 2249, sha256 5cb613903f96a4f0
Root[0,132]
  children: Paragraph[0,132]
    children: Strong[0,131]
      children: Strong[2,129]
        children: Strong[4,127]
          children: Strong[6,125]
            children: Strong[8,123]
…
                                                              children[1]: Text[65,66] value="\n"
                                                                    children[2]: Text[66,67] value="x"
```

## prints {"mode":"beautify"}: code

```
****************************************************************x
x****************************************************************
```

## prints {"mode":"copy"}: code

```
****************************************************************x
x****************************************************************

```
