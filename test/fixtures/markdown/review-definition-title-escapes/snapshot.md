## tokenizes: tokens

```
enter:paragraph[0,108] enter:chunk-text[0,107] enter:data[0,24] exit:data[0,24] enter:character-escape[24,26] exit:character-escape[24,26] enter:data[26,32] exit:data[26,32] enter:character-escape[32,34] exit:character-escape[32,34] enter:data[34,36] exit:data[34,36] enter:data[36,60] exit:data[36,60] enter:character-escape[60,62] exit:character-escape[60,62] enter:data[62,68] exit:data[62,68] enter:character-escape[68,70] exit:character-escape[68,70] enter:data[70,72] exit:data[70,72] enter:data[72,96] exit:data[72,96] enter:character-escape[96,98] exit:character-escape[96,98] enter:data[98,107] exit:data[98,107] exit:chunk-text[0,107] exit:paragraph[0,108] enter:line-ending-blank[108,109] exit:line-ending-blank[108,109] enter:paragraph[109,121] enter:chunk-text[109,120] enter:data[109,113] exit:data[109,113] enter:data[113,117] exit:data[113,117] enter:data[117,120] exit:data[117,120] exit:chunk-text[109,120] exit:paragraph[109,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: Definition[0,36] name="a" value="a" url[5,9] title[11,34]
  children[1]: Definition[36,72] name="b" value="b" url[41,45] title[47,70]
  children[2]: Definition[72,108] name="c" value="c" url[77,81] title[83,106]
  children[3]: Paragraph[109,121]
    children[0]: LinkReference[109,112] name="a" value="a"
      children: Text[110,111] value="a"
    children[1]: Text[112,113] value=" "
    children[2]: LinkReference[113,116] name="b" value="b"
      children: Text[114,115] value="b"
    children[3]: Text[116,117] value=" "
    children[4]: LinkReference[117,120] name="c" value="c"
      children: Text[118,119] value="c"
```

## prints {"mode":"beautify"}: code

```
[a]: /url 'first&#10;second "quoted"'

[b]: /url "first&#10;second 'quoted'"

[c]: /url "first&#10;second ) escaped"

[a] [b] [c]
```

## prints {"mode":"copy"}: code

```
[a]: /url "first
second \"quoted\""
[b]: /url 'first
second \'quoted\''
[c]: /url (first
second \) escaped)

[a] [b] [c]

```
