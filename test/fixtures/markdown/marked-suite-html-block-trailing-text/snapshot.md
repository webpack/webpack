## tokenizes: tokens

```
enter:html-flow[0,44] exit:html-flow[0,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:html-flow[45,86] exit:html-flow[45,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:html-flow[87,130] exit:html-flow[87,130] end=130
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
