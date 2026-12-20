## tokenizes: tokens

```
attr[10,14|16,23|15,16|23,24]' open[0,25|1,9] text[25,26] comment[26,34|30,31|26,30]<!-- attr[41,44|46,47|45,46|47,48]' open[34,49|35,40] open[49,59|50,58] open[59,66|60,65] close[66,77|68,76] close[77,88|79,87] text[88,89] comment[89,97|93,94|89,93]<!-- close[97,104|99,103] text[104,105] comment[105,113|109,110|105,109]<!-- open[113,123|114,122] text[123,124] close[124,135|126,134] end=135
```

## parses: tree

```
Document[0,135]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,77] name="frameset" name[1,9] content[25,66] startTag[0,25] endTag[66,77]
      attributes: Attribute[10,24] name="cols" value="50%,50%" name[10,14] value[16,23]
      childNodes[0]: Text[25,26] value=" "
      childNodes[1]: Comment[26,34] value="c"
      childNodes[2]: Element[34,49] name="frame" selfClosing name[35,40] content[49,49] startTag[34,49]
        attributes: Attribute[41,48] name="src" value="a" name[41,44] value[46,47]
      childNodes[3]: Element[49,66] name="frameset" name[50,58] content[59,66] startTag[49,59]
        childNodes: Element[59,66] name="frame" selfClosing name[60,65] content[66,66] startTag[59,66]
    childNodes[2]: Text[88,89] value=" "
    childNodes[3]: Comment[89,97] value="d"
    childNodes[4]: Text[104,105] value=" "
    childNodes[5]: Element[113,135] name="noframes" name[114,122] content[123,124] startTag[113,123] endTag[124,135]
      childNodes: Text[123,124] value="n"
  childNodes[1]: Comment[105,113] value="e"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<frameset cols="50%,50%"> <!--c--><frame src="a"
    ><frameset
      ><frame></frameset></frameset> <!--d--> <noframes
          >n</noframes
        ></html><!--e-->
```

## prints {"mode":"minify"}: code

```
<frameset cols=50%,50%> <frame src=a><frameset><frame></frameset></frameset><noframes>n</noframes></html>
```

## prints {"mode":"copy"}: code

```
<frameset cols='50%,50%'> <!--c--><frame src='a'><frameset><frame></frameset></frameset> <!--d--></html> <!--e--><noframes>n</noframes>
```
