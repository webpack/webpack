## tokenizes: tokens

```
enter:paragraph[0,78] enter:chunk-text[0,77] enter:data[0,77] exit:data[0,77] exit:chunk-text[0,77] exit:paragraph[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,159] enter:chunk-text[80,158] enter:data[80,158] exit:data[80,158] exit:chunk-text[80,158] exit:paragraph[80,159] end=159
```

## parses: tree

```
Root[0,159]
  children[0]: Paragraph[0,78]
    children[0]: Text[0,18] value="| Table | Header |"
    children[1]: Text[18,19] value="\n"
    children[2]: Text[19,37] value="|-------|--------|"
    children[3]: Text[37,38] value="\n"
    children[4]: Text[38,56] value="| Table | Body   |"
    children[5]: Text[56,57] value="\n"
    children[6]: Text[57,58] value="|"
    children[7]: Text[58,59] value="\n"
    children[8]: Text[59,77] value="| Not   | Enough |"
  children[1]: Paragraph[80,159]
    children[0]: Text[80,98] value="| Table | Header |"
    children[1]: Text[98,99] value="\n"
    children[2]: Text[99,117] value="|-------|--------|"
    children[3]: Text[117,118] value="\n"
    children[4]: Text[118,136] value="| Table | Body   |"
    children[5]: Text[136,137] value="\n"
    children[6]: Text[137,138] value="|"
    children[7]: Text[139,140] value="\n"
    children[8]: Text[140,158] value="| Not   | Enough |"
```

## prints {"mode":"beautify"}: code

```
| Table | Header |
|-------|--------|
| Table | Body   |
|
| Not   | Enough |

| Table | Header |
|-------|--------|
| Table | Body   |
|
| Not   | Enough |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Table | Header |
| --- | --- |
| Table | Body |
|  |  |
| Not | Enough |

| Table | Header |
| --- | --- |
| Table | Body |
|  |  |
| Not | Enough |
```

## prints {"mode":"copy"}: code

```
| Table | Header |
|-------|--------|
| Table | Body   |
|
| Not   | Enough |


| Table | Header |
|-------|--------|
| Table | Body   |
|	
| Not   | Enough |

```
