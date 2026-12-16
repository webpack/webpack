## tokenizes: tokens

```
comment[0,23|4,20|0,4]<!-- text[23,24] open[24,27|25,26] text[27,43] close[43,47|45,46] text[47,48] comment[48,75|52,72|48,52]<!-- text[75,76] open[76,79|77,78] text[79,95] close[95,99|97,98] text[99,100] comment[100,107|104,104|100,104]<!-- text[107,108] open[108,111|109,110] text[111,130] close[130,134|132,133] text[134,135] end=135
```

## parses: tree

```
Document[0,135]
  childNodes[0]: Comment[0,23] value=" Single comment "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[24,47] name="p" name[25,26] content[27,43] startTag[24,27] endTag[43,47]
        childNodes: Text[27,43] value="Between comments"
      childNodes[1]: Text[47,48] value="\n"
      childNodes[2]: Comment[48,75] value=" Multi\nline\ncomment "
      childNodes[3]: Text[75,76] value="\n"
      childNodes[4]: Element[76,99] name="p" name[77,78] content[79,95] startTag[76,79] endTag[95,99]
        childNodes: Text[79,95] value="After multi-line"
      childNodes[5]: Text[99,100] value="\n"
      childNodes[6]: Comment[100,107]
      childNodes[7]: Text[107,108] value="\n"
      childNodes[8]: Element[108,134] name="p" name[109,110] content[111,130] startTag[108,111] endTag[130,134]
        childNodes: Text[111,130] value="Empty comment above"
      childNodes[9]: Text[134,135] value="\n"
```

## parses: errors

```
warning[24,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- Single comment -->
<p>Between comments</p>
<!-- Multi
line
comment -->
<p>After multi-line</p>
<!---->
<p>Empty comment above</p>

```

## prints {"mode":"minify"}: code

```
<p>Between comments</p>

<p>After multi-line</p>

<p>Empty comment above</p>

```

## prints {"mode":"copy"}: code

```
<!-- Single comment -->
<p>Between comments</p>
<!-- Multi
line
comment -->
<p>After multi-line</p>
<!---->
<p>Empty comment above</p>

```
