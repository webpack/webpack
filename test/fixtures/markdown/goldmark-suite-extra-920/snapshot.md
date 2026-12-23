## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:code-indented[5,23] exit:code-indented[5,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:thematic-break[24,28] exit:thematic-break[24,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:code-indented[29,48] exit:code-indented[29,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:thematic-break[49,53] exit:thematic-break[49,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:code-indented[54,74] exit:code-indented[54,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:thematic-break[75,79] exit:thematic-break[75,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:code-indented[80,101] exit:code-indented[80,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:thematic-break[102,106] exit:thematic-break[102,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:block-quote[107,132] enter:block-quote-prefix[107,109] exit:block-quote-prefix[107,109] enter:chunk-text[109,131] enter:data[109,131] exit:data[109,131] exit:chunk-text[109,131] exit:block-quote[107,132] enter:line-ending-blank[132,133] exit:line-ending-blank[132,133] enter:thematic-break[133,137] exit:thematic-break[133,137] enter:line-ending-blank[137,138] exit:line-ending-blank[137,138] enter:block-quote[138,163] enter:block-quote-prefix[138,140] exit:block-quote-prefix[138,140] enter:chunk-text[140,162] enter:data[140,162] exit:data[140,162] exit:chunk-text[140,162] exit:block-quote[138,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:thematic-break[164,168] exit:thematic-break[164,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:code-indented[169,186] exit:code-indented[169,186] enter:line-ending-blank[186,187] exit:line-ending-blank[186,187] enter:thematic-break[187,191] exit:thematic-break[187,191] enter:line-ending-blank[191,192] exit:line-ending-blank[191,192] enter:code-indented[192,211] exit:code-indented[192,211] enter:line-ending-blank[211,212] exit:line-ending-blank[211,212] enter:thematic-break[212,216] exit:thematic-break[212,216] enter:line-ending-blank[216,217] exit:line-ending-blank[216,217] enter:code-indented[217,236] exit:code-indented[217,236] enter:line-ending-blank[236,237] exit:line-ending-blank[236,237] enter:thematic-break[237,241] exit:thematic-break[237,241] enter:line-ending-blank[241,242] exit:line-ending-blank[241,242] enter:code-indented[242,263] exit:code-indented[242,263] enter:line-ending-blank[263,264] exit:line-ending-blank[263,264] enter:thematic-break[264,268] exit:thematic-break[264,268] enter:line-ending-blank[268,269] exit:line-ending-blank[268,269] enter:code-indented[269,292] exit:code-indented[269,292] enter:line-ending-blank[292,293] exit:line-ending-blank[292,293] enter:thematic-break[293,297] exit:thematic-break[293,297] enter:line-ending-blank[297,298] exit:line-ending-blank[297,298] enter:block-quote[298,323] enter:block-quote-prefix[298,300] exit:block-quote-prefix[298,300] enter:chunk-text[300,322] enter:data[300,322] exit:data[300,322] exit:chunk-text[300,322] exit:block-quote[298,323] enter:line-ending-blank[323,324] exit:line-ending-blank[323,324] enter:thematic-break[324,328] exit:thematic-break[324,328] enter:line-ending-blank[328,329] exit:line-ending-blank[328,329] enter:block-quote[329,353] enter:block-quote-prefix[329,331] exit:block-quote-prefix[329,331] enter:chunk-text[331,352] enter:data[331,352] exit:data[331,352] exit:chunk-text[331,352] exit:block-quote[329,353] enter:line-ending-blank[353,354] exit:line-ending-blank[353,354] enter:thematic-break[354,358] exit:thematic-break[354,358] enter:line-ending-blank[358,359] exit:line-ending-blank[358,359] enter:block-quote[359,389] enter:block-quote-prefix[359,360] exit:block-quote-prefix[359,360] enter:chunk-text[360,388] enter:data[360,388] exit:data[360,388] exit:chunk-text[360,388] exit:block-quote[359,389] end=389
```

## parses: tree

```
Root[0,389]
  children[0]: ThematicBreak[0,4]
  children[1]: Code[5,23] value="a\\n \\t\\n    b\n" indented
  children[2]: ThematicBreak[24,28]
  children[3]: Code[29,48] value="a\\n  \\t\\n    b\n" indented
  children[4]: ThematicBreak[49,53]
  children[5]: Code[54,74] value="a\\n   \\t\\n    b\n" indented
  children[6]: ThematicBreak[75,79]
  children[7]: Code[80,101] value="a\\n  \\t  \\n    b\n" indented
  children[8]: ThematicBreak[102,106]
  children[9]: Blockquote[107,132]
    children: Code[109,132] value="a\\n> \\t  \\n>     b\n" indented
  children[10]: ThematicBreak[133,137]
  children[11]: Blockquote[138,163]
    children: Code[140,163] value="a\\n>\\t \\t\\n>     b\n" indented
  children[12]: ThematicBreak[164,168]
  children[13]: Code[169,186] value="a\\n\\t\\n    b\n" indented
  children[14]: ThematicBreak[187,191]
  children[15]: Code[192,211] value="a\\n\\t\\t\\n    b\n" indented
  children[16]: ThematicBreak[212,216]
  children[17]: Code[217,236] value="a\\n    \\n    b\n" indented
  children[18]: ThematicBreak[237,241]
  children[19]: Code[242,263] value="a\\n      \\n    b\n" indented
  children[20]: ThematicBreak[264,268]
  children[21]: Code[269,292] value="a\\n        \\n    b\n" indented
  children[22]: ThematicBreak[293,297]
  children[23]: Blockquote[298,323]
    children: Code[300,323] value="a\\n>     \\n>     b\n" indented
  children[24]: ThematicBreak[324,328]
  children[25]: Blockquote[329,353]
    children: Code[331,353] value="a\\n>\\t\\t\\n>     b\n" indented
  children[26]: ThematicBreak[354,358]
  children[27]: Blockquote[359,389]
    children: Paragraph[360,389]
      children: Text[360,388] value="\\t     a\\n>\\t\\t  \\n>\\t     b"
```

## prints {"mode":"beautify"}: code

```
***

    a\n \t\n    b

***

    a\n  \t\n    b

***

    a\n   \t\n    b

***

    a\n  \t  \n    b

***

>     a\n> \t  \n>     b

***

>     a\n>\t \t\n>     b

***

    a\n\t\n    b

***

    a\n\t\t\n    b

***

    a\n    \n    b

***

    a\n      \n    b

***

    a\n        \n    b

***

>     a\n>     \n>     b

***

>     a\n>\t\t\n>     b

***

> \t     a\n>\t\t  \n>\t     b
```

## prints {"mode":"copy"}: code

```
---

    a\n \t\n    b

---

    a\n  \t\n    b

---

    a\n   \t\n    b

---

    a\n  \t  \n    b

---

>     a\n> \t  \n>     b

---

>     a\n>\t \t\n>     b

---

    a\n\t\n    b

---

    a\n\t\t\n    b

---

    a\n    \n    b

---

    a\n      \n    b

---

    a\n        \n    b

---

>     a\n>     \n>     b

---

>     a\n>\t\t\n>     b

---

>\t     a\n>\t\t  \n>\t     b

```
