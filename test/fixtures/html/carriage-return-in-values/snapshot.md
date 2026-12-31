## tokenizes: tokens

```
attr[3,8|10,13|9,10|13,14]" attr[15,19|20,22] open[0,23|1,2] text[23,24] close[24,28|26,27] warning[31,34]:disallowed-processing-instruction-target text[28,29] comment[29,40|30,39|29,30]< text[40,41] comment[41,52|45,49|41,45]<!-- text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="p" name[1,2] content[23,24] startTag[0,23] endTag[24,28]
        attributes[0]: Attribute[3,14] name="title" value="a\nb" name[3,8] value[10,13]
        attributes[1]: Attribute[15,22] name="lang" value="en" name[15,19] value[20,22]
        childNodes: Text[23,24] value="x"
      childNodes[1]: Text[28,29] value="\n"
      childNodes[2]: Comment[29,40] value="?xml a\nb?"
      childNodes[3]: Text[40,41] value="\n"
      childNodes[4]: Comment[41,52] value="c\nd"
      childNodes[5]: Text[52,53] value="\n"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[31,34]:disallowed-processing-instruction-target
```

## prints {"mode":"beautify"}: code

```
<p
  title="a\rb"
  lang="en"
  >x</p
>
<?xml a\rb?>
<!--c\r
d-->

```

## prints {"mode":"minify"}: code

```
<p title="a\rb" lang=en>x</p>
<?xml a\rb?>


```

## prints {"mode":"copy"}: code

```
<p title="a\rb" lang=en>x</p>
<?xml a\rb?>
<!--c\r
d-->

```
