## tokenizes: tokens

```
open[0,7|1,6] text[7,9] attr[14,21|23,30|22,23|30,31]" open[9,32|10,13] text[32,35] attr[43,45|47,48|46,47|48,49]" attr[50,52|54,55|53,54|55,56]" attr[57,58|60,61|59,60|61,62]" open[35,64|36,42|62,63]/ text[64,67] close[67,73|69,72] text[73,75] open[75,79|76,78] attr[83,88|90,94|89,90|94,95]" open[79,96|80,82] text[96,97] close[97,102|99,101] close[102,107|104,106] text[107,108] close[108,116|110,115] text[116,117] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[9,73] name="svg" svg name[10,13] content[32,67] startTag[9,32] endTag[67,73]
        attributes: Attribute[14,31] name="viewBox" value="0 0 8 8" name[14,21] value[23,30]
        childNodes[0]: Text[32,35] value="   "
        childNodes[1]: Element[35,64] name="circle" svg selfClosing name[36,42] content[64,64] startTag[35,64]
          attributes[0]: Attribute[43,49] name="cx" value="4" name[43,45] value[47,48]
          attributes[1]: Attribute[50,56] name="cy" value="4" name[50,52] value[54,55]
          attributes[2]: Attribute[57,62] name="r" value="3" name[57,58] value[60,61]
        childNodes[2]: Text[64,67] value="   "
      childNodes[1]: Element[0,116] name="table" name[1,6] content[7,108] startTag[0,7] endTag[108,116]
        childNodes[0]: Text[7,75] value="\n\t\n\t"
        childNodes[1]: Element[75,108] name="tbody" name[76,78] content[79,108]
          childNodes[0]: Element[75,102] name="tr" name[76,78] content[79,102] startTag[75,79]
            childNodes: Element[79,102] name="td" name[80,82] content[96,97] startTag[79,96] endTag[97,102]
              attributes: Attribute[83,95] name="class" value="a  b" name[83,88] value[90,94]
              childNodes: Text[96,97] value="y"
          childNodes[1]: Text[107,108] value="\n"
      childNodes[2]: Text[116,117] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[9,32]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<svg viewBox="0 0 8 8">   <circle cx="4" cy="4" r="3" />   </svg><table>
	
	<tr><td class="a b">y</td></tr>
</table>

```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 8 8">   <circle cx=4 cy=4 r=3 />   </svg><table>
	
	<tr><td class="a b">y</tr>
</table>

```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
<svg viewBox="0 0 8 8">   <circle cx=4 cy=4 r=3 />   </svg><table>
	
	<tr><td class="a b">y</tr>
</table>

```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg viewBox="0 0 8 8">   <circle cx=4 cy=4 r=3 />   </svg><table>
	
	<tr><td class="a b">y</tr>
</table>

```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg/foreign-element:"<svg viewBox=\"0 0 8 8\">   <circle cx=4 cy=4 r=3 />   </svg>"
```

## prints {"mode":"copy"}: code

```
<table>
	<svg viewBox="0 0 8 8">   <circle cx="4" cy="4" r="3"/>   </svg>
	<tr><td class="a  b">y</td></tr>
</table>

```
