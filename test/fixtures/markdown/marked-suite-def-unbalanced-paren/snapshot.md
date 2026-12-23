## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,24] enter:chunk-text[13,23] enter:data[13,23] exit:data[13,23] exit:chunk-text[13,23] exit:paragraph[13,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,38] enter:chunk-text[25,37] enter:data[25,34] exit:data[25,34] enter:character-escape[34,36] exit:character-escape[34,36] enter:data[36,37] exit:data[36,37] exit:chunk-text[25,37] exit:paragraph[25,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,51] enter:chunk-text[39,50] enter:data[39,50] exit:data[39,50] exit:chunk-text[39,50] exit:paragraph[39,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,65] enter:chunk-text[52,64] enter:data[52,64] exit:data[52,64] exit:chunk-text[52,64] exit:paragraph[52,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,86] enter:chunk-text[66,85] enter:data[66,70] exit:data[66,70] enter:data[70,74] exit:data[70,74] enter:data[74,78] exit:data[74,78] enter:data[78,82] exit:data[78,82] enter:data[82,85] exit:data[82,85] exit:chunk-text[66,85] exit:paragraph[66,86] end=86
```

## parses: tree

```
Root[0,86]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="[a]: /url(x"
  children[1]: Paragraph[13,24]
    children: Text[13,23] value="[b]: /u)rl"
  children[2]: Definition[25,38] name="c" value="c" url[30,37]
  children[3]: Definition[39,51] name="d" value="d" url[45,49]
  children[4]: Definition[52,65] name="e" value="e" url[57,64]
  children[5]: Paragraph[66,86]
    children[0]: Text[66,74] value="[a] [b] "
    children[1]: LinkReference[74,77] name="c" value="c"
      children: Text[75,76] value="c"
    children[2]: Text[77,78] value=" "
    children[3]: LinkReference[78,81] name="d" value="d"
      children: Text[79,80] value="d"
    children[4]: Text[81,82] value=" "
    children[5]: LinkReference[82,85] name="e" value="e"
      children: Text[83,84] value="e"
```

## prints {"mode":"beautify"}: code

```
[a]: /url(x

[b]: /u)rl

[c]: </url(x>

[d]: <(url>

[e]: </url(x)>

[a] [b] [c] [d] [e]
```

## prints {"mode":"copy"}: code

```
[a]: /url(x

[b]: /u)rl

[c]: /url\(x

[d]: <(url>

[e]: /url(x)

[a] [b] [c] [d] [e]

```
