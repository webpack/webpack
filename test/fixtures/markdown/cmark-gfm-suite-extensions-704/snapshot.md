## tokenizes: tokens

```
enter:paragraph[0,48] enter:chunk-text[0,47] enter:data[0,17] exit:data[0,17] enter:data[17,18] exit:data[17,18] enter:data[18,35] exit:data[18,35] enter:data[35,47] exit:data[35,47] exit:chunk-text[0,47] exit:paragraph[0,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:paragraph[49,78] enter:chunk-text[49,77] enter:data[49,63] exit:data[49,63] enter:data[63,77] exit:data[63,77] exit:chunk-text[49,77] exit:paragraph[49,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,115] enter:chunk-text[79,114] enter:data[79,96] exit:data[79,96] enter:data[96,114] exit:data[96,114] exit:chunk-text[79,114] exit:paragraph[79,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,153] enter:chunk-text[116,152] enter:data[116,144] exit:data[116,144] enter:data[144,152] exit:data[144,152] exit:chunk-text[116,152] exit:paragraph[116,153] enter:line-ending-blank[153,154] exit:line-ending-blank[153,154] enter:line-ending-blank[154,155] exit:line-ending-blank[154,155] enter:paragraph[155,222] enter:chunk-text[155,221] enter:data[155,221] exit:data[155,221] exit:chunk-text[155,221] exit:paragraph[155,222] enter:line-ending-blank[222,223] exit:line-ending-blank[222,223] enter:paragraph[223,298] enter:chunk-text[223,297] enter:data[223,297] exit:data[223,297] exit:chunk-text[223,297] exit:paragraph[223,298] enter:line-ending-blank[298,299] exit:line-ending-blank[298,299] enter:paragraph[299,340] enter:chunk-text[299,339] enter:data[299,310] exit:data[299,310] enter:emphasis[310,318] enter:attention-sequence[310,311] exit:attention-sequence[310,311] enter:chunk-text[311,317] enter:data[311,317] exit:data[311,317] exit:chunk-text[311,317] enter:attention-sequence[317,318] exit:attention-sequence[317,318] exit:emphasis[310,318] enter:data[318,339] exit:data[318,339] exit:chunk-text[299,339] exit:paragraph[299,340] enter:line-ending-blank[340,341] exit:line-ending-blank[340,341] enter:paragraph[341,345] enter:chunk-text[341,344] enter:data[341,344] exit:data[341,344] exit:chunk-text[341,344] exit:paragraph[341,345] enter:line-ending-blank[345,346] exit:line-ending-blank[345,346] enter:paragraph[346,399] enter:chunk-text[346,398] enter:data[346,398] exit:data[346,398] exit:chunk-text[346,398] exit:paragraph[346,399] enter:line-ending-blank[399,400] exit:line-ending-blank[399,400] enter:code-indented[400,470] exit:code-indented[400,470] enter:line-ending-blank[470,471] exit:line-ending-blank[470,471] enter:paragraph[471,498] enter:chunk-text[471,497] enter:data[471,497] exit:data[471,497] exit:chunk-text[471,497] exit:paragraph[471,498] end=498
```

## parses: tree

```
Root[0,498]
  children[0]: Paragraph[0,48]
    children: Text[0,47] value="This is some text![^1]. Other text.[^footnote]."
  children[1]: Paragraph[49,78]
    children: Text[49,77] value="Here's a thing[^other-note]."
  children[2]: Paragraph[79,115]
    children: Text[79,114] value="And another thing[^codeblock-note]."
  children[3]: Paragraph[116,153]
    children: Text[116,152] value="This doesn't have a referent[^nope]."
  children[4]: Paragraph[155,222]
    children: Text[155,221] value="[^other-note]:       no code block here (spaces are stripped away)"
  children[5]: Paragraph[223,298]
    children[0]: Text[223,241] value="[^codeblock-note]:"
    children[1]: Text[241,242] value="\n"
    children[2]: Text[250,297] value="this is now a code block (8 spaces indentation)"
  children[6]: Paragraph[299,340]
    children[0]: Text[299,310] value="[^1]: Some "
    children[1]: Emphasis[310,318]
      children: Text[311,317] value="bolded"
    children[2]: Text[318,339] value=" footnote definition."
  children[7]: Paragraph[341,345]
    children: Text[341,344] value="Hi!"
  children[8]: Paragraph[346,399]
    children[0]: Text[346,358] value="[^footnote]:"
    children[1]: Text[358,359] value="\n"
    children[2]: Text[363,398] value="> Blockquotes can be in a footnote."
  children[9]: Code[400,470] value="    as well as code blocks\n\nor, naturally, simple paragraphs.\n" indented
  children[10]: Paragraph[471,498]
    children: Text[471,497] value="[^unused]: This is unused."
```

## prints {"mode":"beautify"}: code

```
This is some text![^1]. Other text.[^footnote].

Here's a thing[^other-note].

And another thing[^codeblock-note].

This doesn't have a referent[^nope].

[^other-note]:       no code block here (spaces are stripped away)

[^codeblock-note]:
this is now a code block (8 spaces indentation)

[^1]: Some *bolded* footnote definition.

Hi!

[^footnote]:
\> Blockquotes can be in a footnote\.

        as well as code blocks

    or, naturally, simple paragraphs.

[^unused]: This is unused.
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
This is some text![^1]. Other text.[^footnote].

Here's a thing[^other-note].

And another thing[^codeblock-note].

This doesn't have a referent[^nope].

[^other-note]: no code block here (spaces are stripped away)

[^codeblock-note]:
        this is now a code block (8 spaces indentation)

[^1]: Some *bolded* footnote definition.

Hi!

[^footnote]: > Blockquotes can be in a footnote.

        as well as code blocks

    or, naturally, simple paragraphs.

[^unused]: This is unused.
```

## prints {"mode":"copy"}: code

```
This is some text![^1]. Other text.[^footnote].

Here's a thing[^other-note].

And another thing[^codeblock-note].

This doesn't have a referent[^nope].


[^other-note]:       no code block here (spaces are stripped away)

[^codeblock-note]:
        this is now a code block (8 spaces indentation)

[^1]: Some *bolded* footnote definition.

Hi!

[^footnote]:
    > Blockquotes can be in a footnote.

        as well as code blocks

    or, naturally, simple paragraphs.

[^unused]: This is unused.

```
