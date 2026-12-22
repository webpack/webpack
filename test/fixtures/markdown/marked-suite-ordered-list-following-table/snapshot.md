## tokenizes: tokens

```
enter:paragraph[0,102] enter:chunk-text[0,101] enter:data[0,101] exit:data[0,101] exit:chunk-text[0,101] exit:paragraph[0,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:paragraph[103,132] enter:chunk-text[103,131] enter:data[103,131] exit:data[103,131] exit:chunk-text[103,131] exit:paragraph[103,132] end=132
```

## parses: tree

```
Root[0,132]
  children[0]: Paragraph[0,102]
    children[0]: Text[0,16] value="| Item | Notes |"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,30] value="| --- | --- |"
    children[3]: Text[30,31] value="\n"
    children[4]: Text[31,57] value="| 2. Pencil | Table data |"
    children[5]: Text[57,58] value="\n"
    children[6]: Text[58,87] value="2. Check stock | Update notes"
    children[7]: Text[87,88] value="\n"
    children[8]: Text[88,101] value="3. Order more"
  children[1]: Paragraph[103,132]
    children[0]: Text[103,111] value="| Item |"
    children[1]: Text[111,112] value="\n"
    children[2]: Text[112,119] value="| --- |"
    children[3]: Text[119,120] value="\n"
    children[4]: Text[120,127] value="| Pen |"
    children[5]: Text[127,128] value="\n"
    children[6]: Text[128,131] value="10)"
```

## prints {"mode":"beautify"}: code

```
| Item | Notes |
| --- | --- |
| 2. Pencil | Table data |
2. Check stock | Update notes
3. Order more

| Item |
| --- |
| Pen |
10)
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Item | Notes |
| --- | --- |
| 2. Pencil | Table data |

2. Check stock | Update notes
3. Order more

| Item |
| --- |
| Pen |

10) 
```

## prints {"mode":"copy"}: code

```
| Item | Notes |
| --- | --- |
| 2. Pencil | Table data |
2. Check stock | Update notes
3. Order more

| Item |
| --- |
| Pen |
10)

```
