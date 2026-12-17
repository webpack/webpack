## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] warning[41,42]:incorrectly-closed-comment comment[31,42|35,38|31,35]<!-- text[42,46] comment[46,56|50,53|46,50]<!-- close[56,67|58,66] text[67,68] open[68,75|69,74] text[75,76] close[76,84|78,83] close[84,91|86,90] open[91,94|92,93] text[94,95] end=95
```

## parses: tree

```
Document[0,95]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,42] name="head" name[16,20] content[21,42] startTag[15,21]
      childNodes: Element[21,42] name="noscript" name[22,30] content[31,42] startTag[21,31]
        childNodes: Comment[31,42] value=" a "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[42,46] value="PASS"
      childNodes[1]: Comment[46,56] value=" b "
      childNodes[2]: Text[67,68] value=" "
      childNodes[3]: Element[68,84] name="title" name[69,74] content[75,76] startTag[68,75] endTag[76,84]
        childNodes: Text[75,76] value="t"
      childNodes[4]: Element[91,95] name="p" name[92,93] content[94,95] startTag[91,94]
        childNodes: Text[94,95] value="x"
```

## parses: errors

```
warning[41,42]:incorrectly-closed-comment warning[42,46]:char-in-head-noscript warning[56,67]:unexpected-end-tag warning[84,91]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><!-- a --!>PASS<!-- b --></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><!-- a --!>PASS<!-- b --></noscript> <title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><!-- a --!>PASS<!-- b --></noscript> <title>t</title></head><p>x
```
