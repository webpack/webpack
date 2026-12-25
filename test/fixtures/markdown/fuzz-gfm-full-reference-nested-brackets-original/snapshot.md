## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:data[0,15] exit:data[0,15] enter:character-escape[15,17] exit:character-escape[15,17] enter:data[17,25] exit:data[17,25] enter:character-escape[25,27] exit:character-escape[25,27] enter:data[27,35] exit:data[27,35] exit:chunk-text[0,35] exit:paragraph[0,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,43] enter:chunk-text[37,42] enter:data[37,42] exit:data[37,42] exit:chunk-text[37,42] exit:paragraph[37,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,60] enter:chunk-text[44,59] enter:emphasis[44,54] enter:attention-sequence[44,45] exit:attention-sequence[44,45] enter:chunk-text[45,53] enter:data[45,53] exit:data[45,53] exit:chunk-text[45,53] enter:attention-sequence[53,54] exit:attention-sequence[53,54] exit:emphasis[44,54] enter:data[54,59] exit:data[54,59] exit:chunk-text[44,59] exit:paragraph[44,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,77] enter:chunk-text[61,76] enter:data[61,66] exit:data[61,66] enter:data[66,70] exit:data[66,70] enter:data[70,76] exit:data[70,76] exit:chunk-text[61,76] exit:paragraph[61,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:paragraph[78,95] enter:chunk-text[78,94] enter:data[78,82] exit:data[78,82] enter:data[82,94] exit:data[82,94] exit:chunk-text[78,94] exit:paragraph[78,95] end=95
```

## parses: tree

```
Root[0,95]
  children[0]: Definition[0,36] name="foo" value="foo" url[7,20] title[22,34]
  children[1]: Paragraph[37,43]
    children: LinkReference[37,42] name="foo" value="foo"
      children: Text[38,41] value="foo"
  children[2]: Paragraph[44,60]
    children[0]: Emphasis[44,54]
      children: Text[45,53] value="foo _bar"
    children[1]: Text[54,59] value=" baz_"
  children[3]: Paragraph[61,77]
    children[0]: LinkReference[61,66] name="foo" value="foo"
      children: Text[62,65] value="foo"
    children[1]: Text[66,76] value="[ref[bar]]"
  children[4]: Paragraph[78,95]
    children: Text[78,94] value="[ref[bar]]: /uri"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url\\bar*baz "foo\"bar\\baz"

[foo]

*foo _bar* baz_

[foo][ref[bar]]

[ref[bar]]: /uri
```

## prints {"mode":"copy"}: code

```
[foo]: /url\bar\*baz "foo\"bar\baz"

[foo]

*foo _bar* baz_

[foo][ref[bar]]

[ref[bar]]: /uri

```
