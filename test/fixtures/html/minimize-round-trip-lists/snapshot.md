## tokenizes: tokens

```
open[0,4|1,3] text[4,6] open[6,10|7,9] text[10,14] open[14,18|15,17] text[18,22] open[22,26|23,25] text[26,27] close[27,32|29,31] text[32,35] close[35,40|37,39] text[40,42] close[42,47|44,46] text[47,49] open[49,53|50,52] text[53,54] close[54,59|56,58] text[59,60] close[60,65|62,64] text[65,66] open[66,70|67,69] text[70,72] open[72,76|73,75] text[76,77] close[77,82|79,81] text[82,84] open[84,88|85,87] text[88,89] close[89,94|91,93] text[94,95] close[95,100|97,99] text[100,101] attr[105,113|115,123|114,115|123,124]" open[101,125|102,104] text[125,127] open[127,131|128,130] text[131,132] close[132,137|134,136] text[137,138] close[138,143|140,142] text[143,144] end=144
```

## parses: tree

```
Document[0,144]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,65] name="ul" name[1,3] content[4,60] startTag[0,4] endTag[60,65]
        childNodes[0]: Text[4,6] value="\n\t"
        childNodes[1]: Element[6,47] name="li" name[7,9] content[10,42] startTag[6,10] endTag[42,47]
          childNodes[0]: Text[10,14] value="a\n\t\t"
          childNodes[1]: Element[14,40] name="ul" name[15,17] content[18,35] startTag[14,18] endTag[35,40]
            childNodes[0]: Text[18,22] value="\n\t\t\t"
            childNodes[1]: Element[22,32] name="li" name[23,25] content[26,27] startTag[22,26] endTag[27,32]
              childNodes: Text[26,27] value="b"
            childNodes[2]: Text[32,35] value="\n\t\t"
          childNodes[2]: Text[40,42] value="\n\t"
        childNodes[2]: Text[47,49] value="\n\t"
        childNodes[3]: Element[49,59] name="li" name[50,52] content[53,54] startTag[49,53] endTag[54,59]
          childNodes: Text[53,54] value="c"
        childNodes[4]: Text[59,60] value="\n"
      childNodes[1]: Text[65,66] value="\n"
      childNodes[2]: Element[66,100] name="dl" name[67,69] content[70,95] startTag[66,70] endTag[95,100]
        childNodes[0]: Text[70,72] value="\n\t"
        childNodes[1]: Element[72,82] name="dt" name[73,75] content[76,77] startTag[72,76] endTag[77,82]
          childNodes: Text[76,77] value="x"
        childNodes[2]: Text[82,84] value="\n\t"
        childNodes[3]: Element[84,94] name="dd" name[85,87] content[88,89] startTag[84,88] endTag[89,94]
          childNodes: Text[88,89] value="y"
        childNodes[4]: Text[94,95] value="\n"
      childNodes[3]: Text[100,101] value="\n"
      childNodes[4]: Element[101,143] name="ol" name[102,104] content[125,138] startTag[101,125] endTag[138,143]
        attributes: Attribute[105,124] name="reversed" value="reversed" name[105,113] value[115,123]
        childNodes[0]: Text[125,127] value="\n\t"
        childNodes[1]: Element[127,137] name="li" name[128,130] content[131,132] startTag[127,131] endTag[132,137]
          childNodes: Text[131,132] value="1"
        childNodes[2]: Text[137,138] value="\n"
      childNodes[5]: Text[143,144] value="\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul>
	<li>a
		<ul>
			<li>b</li>
		</ul>
	</li>
	<li>c</li>
</ul>
<dl>
	<dt>x</dt>
	<dd>y</dd>
</dl>
<ol reversed="reversed">
	<li>1</li>
</ol>

```

## prints {"mode":"minify"}: code

```
<ul>
	<li>a
		<ul>
			<li>b</li>
		</ul>
	</li>
	<li>c</li>
</ul>
<dl>
	<dt>x</dt>
	<dd>y</dd>
</dl>
<ol reversed>
	<li>1</li>
</ol>

```
