## tokenizes: tokens

```
attr[3,7|9,14|8,9|14,15]" open[0,16|1,2] text[16,17] close[17,21|19,20] attr[24,28|30,35|29,30|35,36]" open[21,37|22,23] text[37,38] close[38,42|40,41] open[42,47|43,45|45,46]/ attr[54,58|60,64|59,60|64,65]" open[47,68|48,53|66,67]/ open[68,74|69,72|72,73]/ text[74,75] close[75,81|77,80] end=81
```

## parses: tree

```
Document[0,81]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="a" name[1,2] content[16,17] startTag[0,16] endTag[17,21]
        attributes: Attribute[3,15] name="href" value="x?a=1" name[3,7] value[9,14]
        childNodes: Text[16,17] value="q"
      childNodes[1]: Element[21,42] name="a" name[22,23] content[37,38] startTag[21,37] endTag[38,42]
        attributes: Attribute[24,36] name="href" value="plain" name[24,28] value[30,35]
        childNodes: Text[37,38] value="u"
      childNodes[2]: Element[42,47] name="br" selfClosing name[43,45] content[47,47] startTag[42,47]
      childNodes[3]: Element[47,68] name="input" selfClosing name[48,53] content[68,68] startTag[47,68]
        attributes: Attribute[54,65] name="type" value="text" name[54,58] value[60,64]
      childNodes[4]: Element[68,81] name="div" name[69,72] content[74,75] startTag[68,74] endTag[75,81]
        childNodes: Text[74,75] value="t"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[68,74]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<a href="x?a=1">q</a><a href="plain">u</a><br /><input
  type="text"
/><div />t</div>
```

## prints {"mode":"minify"}: code

```
<a href="x?a=1">q</a><a href=plain>u</a><br><input type=text><div>t</div>
```

## prints {"mode":"copy"}: code

```
<a href="x?a=1">q</a><a href="plain">u</a><br/><input type="text" /><div/>t</div>
```
