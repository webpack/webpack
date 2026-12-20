## tokenizes: tokens

```
open[0,5|1,4] text[5,7] open[7,10|8,9] text[10,17] open[17,25|18,24] text[25,30] open[30,34|31,33] text[34,40] close[40,45|42,44] close[45,54|47,53] text[54,59] close[59,63|61,62] text[63,65] open[65,69|66,68] text[69,72] open[72,76|73,75] text[76,82] close[82,87|84,86] text[87,90] open[90,94|91,93] text[94,100] close[100,105|102,104] text[105,107] close[107,112|109,111] text[112,113] close[113,119|115,118] text[119,120] end=120
```

## parses: tree

```
Document[0,120]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,119] name="div" name[1,4] content[5,113] startTag[0,5] endTag[113,119]
        childNodes[0]: Text[5,7] value="\n\t"
        childNodes[1]: Element[7,63] name="p" name[8,9] content[10,59] startTag[7,10] endTag[59,63]
          childNodes[0]: Text[10,17] value="Nested "
          childNodes[1]: Element[17,54] name="strong" name[18,24] content[25,45] startTag[17,25] endTag[45,54]
            childNodes[0]: Text[25,30] value="bold "
            childNodes[1]: Element[30,45] name="em" name[31,33] content[34,40] startTag[30,34] endTag[40,45]
              childNodes: Text[34,40] value="italic"
          childNodes[2]: Text[54,59] value=" text"
        childNodes[2]: Text[63,65] value="\n\t"
        childNodes[3]: Element[65,112] name="ul" name[66,68] content[69,107] startTag[65,69] endTag[107,112]
          childNodes[0]: Text[69,72] value="\n\t\t"
          childNodes[1]: Element[72,87] name="li" name[73,75] content[76,82] startTag[72,76] endTag[82,87]
            childNodes: Text[76,82] value="Item 1"
          childNodes[2]: Text[87,90] value="\n\t\t"
          childNodes[3]: Element[90,105] name="li" name[91,93] content[94,100] startTag[90,94] endTag[100,105]
            childNodes: Text[94,100] value="Item 2"
          childNodes[4]: Text[105,107] value="\n\t"
        childNodes[4]: Text[112,113] value="\n"
      childNodes[1]: Text[119,120] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>
	<p>Nested <strong>bold <em>italic</em></strong> text</p>
	<ul>
		<li>Item 1</li>
		<li>Item 2</li>
	</ul>
</div>

```
