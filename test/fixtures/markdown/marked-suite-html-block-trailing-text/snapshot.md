## tokenizes: tokens

```
enter:html-flow[0,33] exit:html-flow[0,33] enter:paragraph[33,44] enter:chunk-text[33,43] enter:emphasis[33,43] enter:attention-sequence[33,34] exit:attention-sequence[33,34] enter:chunk-text[34,42] enter:data[34,42] exit:data[34,42] exit:chunk-text[34,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[33,43] exit:chunk-text[33,43] exit:paragraph[33,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:html-flow[45,75] exit:html-flow[45,75] enter:paragraph[75,86] enter:chunk-text[75,85] enter:emphasis[75,85] enter:attention-sequence[75,76] exit:attention-sequence[75,76] enter:chunk-text[76,84] enter:data[76,84] exit:data[76,84] exit:chunk-text[76,84] enter:attention-sequence[84,85] exit:attention-sequence[84,85] exit:emphasis[75,85] exit:chunk-text[75,85] exit:paragraph[75,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:html-flow[87,119] exit:html-flow[87,119] enter:paragraph[119,130] enter:chunk-text[119,129] enter:emphasis[119,129] enter:attention-sequence[119,120] exit:attention-sequence[119,120] enter:chunk-text[120,128] enter:data[120,128] exit:data[120,128] exit:chunk-text[120,128] enter:attention-sequence[128,129] exit:attention-sequence[128,129] exit:emphasis[119,129] exit:chunk-text[119,129] exit:paragraph[119,130] end=130
```

## parses: tree

```
Root[0,130]
  children[0]: Html[0,33] value="<?php echo '>'; ?>*not emphasis*\n"
  children[1]: Paragraph[33,44]
    children: Emphasis[33,43]
      children: Text[34,42] value="emphasis"
  children[2]: Html[45,75] value="<!DOCTYPE html>*not emphasis*\n"
  children[3]: Paragraph[75,86]
    children: Emphasis[75,85]
      children: Text[76,84] value="emphasis"
  children[4]: Html[87,119] value="<![CDATA[ raw ]]>*not emphasis*\n"
  children[5]: Paragraph[119,130]
    children: Emphasis[119,129]
      children: Text[120,128] value="emphasis"
```

## prints {"mode":"beautify"}: code

```
<?php echo '>'; ?>*not emphasis*

*emphasis*

<!DOCTYPE html>*not emphasis*

*emphasis*

<![CDATA[ raw ]]>*not emphasis*

*emphasis*

```

## prints {"mode":"copy"}: code

```
<?php echo '>'; ?>*not emphasis*
*emphasis*

<!DOCTYPE html>*not emphasis*
*emphasis*

<![CDATA[ raw ]]>*not emphasis*
*emphasis*

```
