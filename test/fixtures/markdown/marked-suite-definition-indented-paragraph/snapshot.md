## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,14] exit:data[0,14] enter:data[14,17] exit:data[14,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,58] enter:chunk-text[19,57] enter:data[19,57] exit:data[19,57] exit:chunk-text[19,57] exit:paragraph[19,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:setext-heading[59,85] enter:chunk-text[59,80] enter:data[59,77] exit:data[59,77] enter:data[77,80] exit:data[77,80] exit:chunk-text[59,80] enter:setext-heading-line[81,85] exit:setext-heading-line[81,85] exit:setext-heading[59,85] enter:line-ending-blank[85,86] exit:line-ending-blank[85,86] enter:paragraph[86,97] enter:chunk-text[86,96] enter:data[86,96] exit:data[86,96] exit:chunk-text[86,96] exit:paragraph[86,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:code-indented[98,122] exit:code-indented[98,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:paragraph[123,153] enter:chunk-text[123,152] enter:data[123,152] exit:data[123,152] exit:chunk-text[123,152] exit:paragraph[123,153] enter:line-ending-blank[153,154] exit:line-ending-blank[153,154] enter:paragraph[154,181] enter:chunk-text[154,180] enter:data[154,180] exit:data[154,180] exit:chunk-text[154,180] exit:paragraph[154,181] end=181
```

## parses: tree

```
Root[0,181]
  children[0]: Definition[0,10] name="a" value="a" url[5,9]
  children[1]: Paragraph[10,18]
    children: LinkReference[14,17] name="a" value="a"
      children: Text[15,16] value="a"
  children[2]: Definition[19,31] name="b" value="b" url[24,30]
  children[3]: Paragraph[31,58]
    children[0]: Text[35,40] value="plain"
    children[1]: Text[40,41] value="\n"
    children[2]: Text[45,57] value="continuation"
  children[4]: Definition[59,73] name="c" value="c" url[64,72]
  children[5]: Heading[73,85] value=1 setext
    children: LinkReference[77,80] name="c" value="c"
      children: Text[78,79] value="c"
  children[6]: Definition[86,97] name="d" value="d" url[91,96]
  children[7]: Code[98,122] value="[d]\n\nstandalone\n" indented
  children[8]: Definition[123,133] name="e" value="e" url[128,132]
  children[9]: Paragraph[133,153]
    children: Text[137,152] value="# not a heading"
  children[10]: Definition[154,164] name="f" value="f" url[159,163]
  children[11]: Paragraph[164,181]
    children: Text[168,180] value="- not a list"
```

## prints {"mode":"beautify"}: code

```
[a]: /url

[a]

[b]: /other

plain
continuation

[c]: /heading

[c]
===

[d]: /code

    [d]

    standalone

[e]: /url

\# not a heading

[f]: /url

\- not a list
```

## prints {"mode":"copy"}: code

```
[a]: /url
    [a]

[b]: /other
    plain
    continuation

[c]: /heading
    [c]
===

[d]: /code

    [d]

    standalone

[e]: /url
    # not a heading

[f]: /url
    - not a list

```
