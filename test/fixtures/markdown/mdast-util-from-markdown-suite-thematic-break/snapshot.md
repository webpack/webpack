## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:thematic-break[5,9] exit:thematic-break[5,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,14] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] exit:paragraph[10,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:thematic-break[15,21] exit:thematic-break[15,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,31] enter:chunk-text[22,30] enter:data[22,30] exit:data[22,30] exit:chunk-text[22,30] exit:paragraph[22,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:thematic-break[32,36] exit:thematic-break[32,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,41] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] exit:paragraph[37,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[5,9]
  children[2]: Paragraph[10,14]
    children: Text[10,13] value="+++"
  children[3]: ThematicBreak[15,21]
  children[4]: Paragraph[22,31]
    children: Text[22,30] value="++ ++ ++"
  children[5]: ThematicBreak[32,36]
  children[6]: Paragraph[37,41]
    children: Text[37,40] value="-+-"
```

## prints {"mode":"beautify"}: code

```
***

***

+++

***

++ ++ ++

***

-+-
```

## prints {"mode":"copy"}: code

```
***

---

+++

- - -

++ ++ ++

___

-+-

```
