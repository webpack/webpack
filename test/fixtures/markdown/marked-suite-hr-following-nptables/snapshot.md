## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,43] exit:data[0,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:thematic-break[44,48] exit:thematic-break[44,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:setext-heading[49,97] enter:chunk-text[49,92] enter:data[49,92] exit:data[49,92] exit:chunk-text[49,92] enter:setext-heading-line[93,97] exit:setext-heading-line[93,97] exit:setext-heading[49,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:setext-heading[98,162] enter:chunk-text[98,157] enter:data[98,157] exit:data[98,157] exit:chunk-text[98,157] enter:setext-heading-line[158,162] exit:setext-heading-line[158,162] exit:setext-heading[98,162] end=162
```

## parses: tree

```
Root[0,162]
  children[0]: Paragraph[0,44]
    children[0]: Text[1,10] value="abc | def"
    children[1]: Text[10,11] value="\n"
    children[2]: Text[12,21] value="--- | ---"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[23,32] value="bar | foo"
    children[5]: Text[32,33] value="\n"
    children[6]: Text[34,43] value="baz | boo"
  children[1]: ThematicBreak[44,48]
  children[2]: Heading[49,97] value=2 setext
    children[0]: Text[50,59] value="abc | def"
    children[1]: Text[59,60] value="\n"
    children[2]: Text[61,70] value="--- | ---"
    children[3]: Text[70,71] value="\n"
    children[4]: Text[72,81] value="bar | foo"
    children[5]: Text[81,82] value="\n"
    children[6]: Text[83,92] value="baz | boo"
  children[3]: Heading[98,162] value=2 setext
    children[0]: Text[98,113] value="text then table"
    children[1]: Text[113,114] value="\n"
    children[2]: Text[115,124] value="abc | def"
    children[3]: Text[124,125] value="\n"
    children[4]: Text[126,135] value="--- | ---"
    children[5]: Text[135,136] value="\n"
    children[6]: Text[137,146] value="bar | foo"
    children[7]: Text[146,147] value="\n"
    children[8]: Text[148,157] value="baz | boo"
```

## prints {"mode":"beautify"}: code

```
abc | def
--- | ---
bar | foo
baz | boo

***

abc | def
--- | ---
bar | foo
baz | boo
---

text then table
abc | def
--- | ---
bar | foo
baz | boo
---
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

***

| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

***

text then table

| abc | def |
| --- | --- |
| bar | foo |
| baz | boo |

***
```

## prints {"mode":"copy"}: code

```
 abc | def
 --- | ---
 bar | foo
 baz | boo
___

 abc | def
 --- | ---
 bar | foo
 baz | boo
---

text then table
 abc | def
 --- | ---
 bar | foo
 baz | boo
---

```
