## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:code-indented[4,24] exit:code-indented[4,24] enter:thematic-break[24,37] exit:thematic-break[24,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,116] enter:chunk-text[38,115] enter:data[38,86] exit:data[38,86] enter:emphasis[86,96] enter:attention-sequence[86,87] exit:attention-sequence[86,87] enter:chunk-text[87,95] enter:data[87,95] exit:data[87,95] exit:chunk-text[87,95] enter:attention-sequence[95,96] exit:attention-sequence[95,96] exit:emphasis[86,96] enter:data[96,108] exit:data[96,108] enter:emphasis[108,114] enter:attention-sequence[108,109] exit:attention-sequence[108,109] enter:chunk-text[109,113] enter:data[109,113] exit:data[109,113] exit:chunk-text[109,113] enter:attention-sequence[113,114] exit:attention-sequence[113,114] exit:emphasis[108,114] enter:data[114,115] exit:data[114,115] exit:chunk-text[38,115] exit:paragraph[38,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:thematic-break[117,121] exit:thematic-break[117,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: ThematicBreak[0,4]
  children[1]: Code[4,24] value="       v spaces\n" indented
  children[2]: ThematicBreak[24,37]
  children[3]: Paragraph[38,116]
    children[0]: Text[38,86] value="This paragraph should be considered part of the "
    children[1]: Emphasis[86,96] underscore
      children: Text[87,95] value="markdown"
    children[2]: Text[96,108] value=" instead of "
    children[3]: Emphasis[108,114]
      children: Text[109,113] value="yaml"
    children[4]: Text[114,115] value="."
  children[4]: ThematicBreak[117,121]
```

## prints {"mode":"beautify"}: code

```
***

           v spaces

***

This paragraph should be considered part of the _markdown_ instead of *yaml*.

***
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
           v spaces
---

This paragraph should be considered part of the _markdown_ instead of *yaml*.

***
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
           v spaces
---

This paragraph should be considered part of the _markdown_ instead of *yaml*.

***
```

## prints {"mode":"copy"}: code

```
---
           v spaces
---         

This paragraph should be considered part of the _markdown_ instead of *yaml*.

---

```
