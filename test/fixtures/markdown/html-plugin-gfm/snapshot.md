## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,24] enter:chunk-text[4,19] enter:data[4,19] exit:data[4,19] exit:chunk-text[4,19] enter:setext-heading-line[20,24] exit:setext-heading-line[20,24] exit:setext-heading[4,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,97] enter:chunk-text[25,96] enter:data[25,75] exit:data[25,75] enter:code-text[75,78] enter:code-text-sequence[75,76] exit:code-text-sequence[75,76] enter:code-text-data[76,77] exit:code-text-data[76,77] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] exit:code-text[75,78] enter:data[78,96] exit:data[78,96] exit:chunk-text[25,96] exit:paragraph[25,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,130] enter:chunk-text[98,129] enter:data[98,129] exit:data[98,129] exit:chunk-text[98,129] exit:paragraph[98,130] enter:line-ending-blank[130,131] exit:line-ending-blank[130,131] enter:list-unordered[131,153] enter:list-item[131,142] enter:list-item-prefix[131,132] enter:list-item-marker[131,132] exit:list-item-marker[131,132] exit:list-item-prefix[131,132] enter:chunk-text[133,141] enter:data[133,141] exit:data[133,141] exit:chunk-text[133,141] exit:list-item[131,142] enter:list-item[142,153] enter:list-item-prefix[142,143] enter:list-item-marker[142,143] exit:list-item-marker[142,143] exit:list-item-prefix[142,143] enter:chunk-text[144,152] enter:data[144,152] exit:data[144,152] exit:chunk-text[144,152] exit:list-item[142,153] exit:list-unordered[131,153] enter:line-ending-blank[153,154] exit:line-ending-blank[153,154] enter:list-unordered[154,184] enter:list-item[154,166] enter:list-item-prefix[154,155] enter:list-item-marker[154,155] exit:list-item-marker[154,155] exit:list-item-prefix[154,155] enter:chunk-text[156,165] enter:data[156,165] exit:data[156,165] exit:chunk-text[156,165] exit:list-item[154,166] enter:line-ending-blank[166,167] exit:line-ending-blank[166,167] enter:list-item[167,184] enter:list-item-prefix[167,168] enter:list-item-marker[167,168] exit:list-item-marker[167,168] exit:list-item-prefix[167,168] enter:chunk-text[169,183] enter:data[169,183] exit:data[169,183] exit:chunk-text[169,183] exit:list-item[167,184] exit:list-unordered[154,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:paragraph[185,267] enter:chunk-text[185,266] enter:data[185,190] exit:data[185,190] enter:data[190,204] exit:data[190,204] enter:data[204,222] exit:data[204,222] enter:data[222,236] exit:data[222,236] enter:data[236,266] exit:data[236,266] exit:chunk-text[185,266] exit:paragraph[185,267] enter:line-ending-blank[267,268] exit:line-ending-blank[267,268] enter:html-flow[268,310] exit:html-flow[268,310] enter:line-ending-blank[310,311] exit:line-ending-blank[310,311] enter:paragraph[311,347] enter:chunk-text[311,346] enter:data[311,337] exit:data[311,337] enter:data[337,346] exit:data[337,346] exit:chunk-text[311,346] exit:paragraph[311,347] enter:line-ending-blank[347,348] exit:line-ending-blank[347,348] enter:paragraph[348,373] enter:chunk-text[348,372] enter:data[348,372] exit:data[348,372] exit:chunk-text[348,372] exit:paragraph[348,373] enter:line-ending-blank[373,374] exit:line-ending-blank[373,374] enter:code-indented[374,399] exit:code-indented[374,399] enter:line-ending-blank[399,400] exit:line-ending-blank[399,400] enter:paragraph[400,417] enter:chunk-text[400,416] enter:data[400,416] exit:data[400,416] exit:chunk-text[400,416] exit:paragraph[400,417] enter:line-ending-blank[417,418] exit:line-ending-blank[417,418] enter:paragraph[418,443] enter:chunk-text[418,442] enter:data[418,442] exit:data[418,442] exit:chunk-text[418,442] exit:paragraph[418,443] enter:line-ending-blank[443,444] exit:line-ending-blank[443,444] enter:paragraph[444,454] enter:chunk-text[444,453] enter:data[444,453] exit:data[444,453] exit:chunk-text[444,453] exit:paragraph[444,454] end=454
```

## parses: tree

````
Root[0,454]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,24] value=2 setext
    children: Text[4,19] value="title: left out"
  children[2]: Paragraph[25,97]
    children[0]: Text[25,48] value="| Left | Right | None |"
    children[1]: Text[48,49] value="\n"
    children[2]: Text[49,72] value="| :--- | ----: | ---- |"
    children[3]: Text[72,73] value="\n"
    children[4]: Text[73,75] value="| "
    children[5]: InlineCode[75,78] value="a"
    children[6]: Text[78,96] value="  | ~~b~~ | c    |"
  children[3]: Paragraph[98,130]
    children[0]: Text[98,113] value="| Header only |"
    children[1]: Text[113,114] value="\n"
    children[2]: Text[114,129] value="| ----------- |"
  children[4]: List[131,153]
    children[0]: ListItem[131,142]
      children: Paragraph[133,142]
        children: Text[133,141] value="[x] done"
    children[1]: ListItem[142,153]
      children: Paragraph[144,153]
        children: Text[144,152] value="[ ] open"
  children[5]: List[154,184] spread
    children[0]: ListItem[154,166]
      children: Paragraph[156,166]
        children: Text[156,165] value="[x] loose"
    children[1]: ListItem[167,184]
      children: Paragraph[169,184]
        children: Text[169,183] value="[ ] also loose"
  children[6]: Paragraph[185,267]
    children: Text[185,266] value="First[^note], again[^note] and nested[^code], empty[^empty]. See www.example.com."
  children[7]: Html[268,310] value="<script>filtered</script> and <b>kept</b>\n"
  children[8]: Paragraph[311,347]
    children[0]: Text[311,337] value="[^note]: A note that calls"
    children[1]: LinkReference[337,345] name="^inner" value="^inner"
      children: Text[338,344] value="^inner"
    children[2]: Text[345,346] value="."
  children[9]: Paragraph[348,373]
    children: Text[348,372] value="[^code]: Ends with code:"
  children[10]: Code[374,399] value="```\ncode\n```\n" indented
  children[11]: Definition[400,417] name="^inner" value="^inner" url[410,416]
  children[12]: Paragraph[418,443]
    children: Text[418,442] value="[^unused]: Never called."
  children[13]: Paragraph[444,454]
    children: Text[444,453] value="[^empty]:"
````

## prints {"mode":"beautify"}: code

````
***

title: left out
---

| Left | Right | None |
| :--- | ----: | ---- |
| `a`  | ~~b~~ | c    |

| Header only |
| ----------- |

- [x] done
- [ ] open

* [x] loose

* [ ] also loose

First[^note], again[^note] and nested[^code], empty[^empty]. See www.example.com.

<script>filtered</script> and <b>kept</b>

[^note]: A note that calls[^inner].

[^code]: Ends with code:

    ```
    code
    ```

[^inner]: Inner.

[^unused]: Never called.

[^empty]:

````

## prints {"mode":"copy"}: code

````
---
title: left out
---

| Left | Right | None |
| :--- | ----: | ---- |
| `a`  | ~~b~~ | c    |

| Header only |
| ----------- |

- [x] done
- [ ] open

* [x] loose

* [ ] also loose

First[^note], again[^note] and nested[^code], empty[^empty]. See www.example.com.

<script>filtered</script> and <b>kept</b>

[^note]: A note that calls[^inner].

[^code]: Ends with code:

    ```
    code
    ```

[^inner]: Inner.

[^unused]: Never called.

[^empty]:

````

## prints {"mode":"minify","dialect":"gfm","frontmatter":"yaml"}: code

````
---
title: left out
---

| Left | Right | None |
| :--- | ---: | --- |
| `a` | ~~b~~ | c |

| Header only |
| --- |

- [x] done
- [ ] open

* [x] loose

* [ ] also loose

First[^note], again[^note] and nested[^code], empty[^empty]. See www.example.com.

<script>filtered</script> and <b>kept</b>

[^note]: A note that calls[^inner].

[^code]: Ends with code:

    ```
    code
    ```

[^inner]: Inner.

[^unused]: Never called.

[^empty]:

````

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm","frontmatter":"yaml"}}: tree

```
Root[0,454]
  children[0]: Frontmatter[0,24] name="yaml" value="title: left out"
  children[1]: Table[25,97] value="left,right,"
    children[0]: TableRow[25,49]
      children[0]: TableCell[27,31]
        children: Text[27,31] value="Left"
      children[1]: TableCell[34,39]
        children: Text[34,39] value="Right"
      children[2]: TableCell[42,46]
        children: Text[42,46] value="None"
    children[1]: TableRow[73,97]
      children[0]: TableCell[75,78]
        children: InlineCode[75,78] value="a"
      children[1]: TableCell[82,87]
        children: Delete[82,87]
          children: Text[84,85] value="b"
      children[2]: TableCell[90,91]
        children: Text[90,91] value="c"
  children[2]: Table[98,130]
    children: TableRow[98,114]
      children: TableCell[100,111]
        children: Text[100,111] value="Header only"
  children[3]: List[131,153]
    children[0]: ListItem[131,142] task
      children: Paragraph[133,142]
        children: Text[137,141] value="done"
    children[1]: ListItem[142,153] task
      children: Paragraph[144,153]
        children: Text[148,152] value="open"
  children[4]: List[154,184] spread
    children[0]: ListItem[154,166] task
      children: Paragraph[156,166]
        children: Text[160,165] value="loose"
    children[1]: ListItem[167,184] task
      children: Paragraph[169,184]
        children: Text[173,183] value="also loose"
  children[5]: Paragraph[185,267]
    children[0]: Text[185,190] value="First"
    children[1]: FootnoteReference[190,197] name="note" value="note"
    children[2]: Text[197,204] value=", again"
    children[3]: FootnoteReference[204,211] name="note" value="note"
    children[4]: Text[211,222] value=" and nested"
    children[5]: FootnoteReference[222,229] name="code" value="code"
    children[6]: Text[229,236] value=", empty"
    children[7]: FootnoteReference[236,244] name="empty" value="empty"
    children[8]: Text[244,250] value=". See "
    children[9]: Link[250,265] autolink url="http://www.example.com"
      children: Text[250,265] value="www.example.com"
    children[10]: Text[265,266] value="."
  children[6]: Html[268,310] value="<script>filtered</script> and <b>kept</b>\n"
  children[7]: FootnoteDefinition[311,347] name="note" value="note"
    children: Paragraph[320,347]
      children[0]: Text[320,337] value="A note that calls"
      children[1]: FootnoteReference[337,345] name="inner" value="inner"
      children[2]: Text[345,346] value="."
  children[8]: FootnoteDefinition[348,399] name="code" value="code"
    children[0]: Paragraph[357,373]
      children: Text[357,372] value="Ends with code:"
    children[1]: Code[378,399] value="code\n"
  children[9]: FootnoteDefinition[400,417] name="inner" value="inner"
    children: Paragraph[410,417]
      children: Text[410,416] value="Inner."
  children[10]: FootnoteDefinition[418,443] name="unused" value="unused"
    children: Paragraph[429,443]
      children: Text[429,442] value="Never called."
  children[11]: FootnoteDefinition[444,454] name="empty" value="empty"
```
