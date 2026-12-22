## tokenizes: tokens

```
length 20025, sha256 5d0ac96f7a1d73f1
enter:paragraph[0,901] enter:chunk-text[0,900] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] 
…
hunk-text[891,896] enter:attention-sequence[896,897] exit:attention-sequence[896,897] exit:emphasis[890,897] enter:data[897,900] exit:data[897,900] exit:chunk-text[0,900] exit:paragraph[0,901] end=901
```

## parses: tree

```
length 8314, sha256 c30c45c5081117e4
Root[0,901]
  children: Paragraph[0,901]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="z"
    children[1]: Text[3,8] value=" ~~a "
    children[2]: Emphasis[8,15]
      children: Tex
…
ext[877,882] value="b~~ c"
    children[127]: Text[883,890] value="d* ~~a "
    children[128]: Emphasis[890,897]
      children: Text[891,896] value="b~~ c"
    children[129]: Text[897,899] value="d*"
```

## prints {"mode":"beautify"}: code

```
length 899, sha256 850120dbf3b7e107
*z* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* 
…
c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d*
```

## prints {"mode":"copy"}: code

```
length 901, sha256 584d5bae48024a08
*z* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* 
…
d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* ~~a *b~~ c*d* 

```
