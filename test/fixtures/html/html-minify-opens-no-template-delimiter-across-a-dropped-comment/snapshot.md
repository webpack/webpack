## tokenizes: tokens

```
open[0,3|1,2] text[3,4] comment[4,12|8,9|4,8]<!-- text[12,20] close[20,24|22,23] text[24,25] open[25,28|26,27] text[28,29] comment[29,37|33,34|29,33]<!-- text[37,41] close[41,45|43,44] text[45,46] open[46,49|47,48] text[49,50] comment[50,58|54,55|50,54]<!-- text[58,61] close[61,65|63,64] text[65,66] open[66,69|67,68] text[69,74] comment[74,82|78,79|74,78]<!-- text[82,85] close[85,89|87,88] text[89,90] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="p" name[1,2] content[3,20] startTag[0,3] endTag[20,24]
        childNodes[0]: Text[3,4] value="{"
        childNodes[1]: Comment[4,12] value="x"
        childNodes[2]: Text[12,20] value="{value}}"
      childNodes[1]: Text[24,25] value="\n"
      childNodes[2]: Element[25,45] name="p" name[26,27] content[28,41] startTag[25,28] endTag[41,45]
        childNodes[0]: Text[28,29] value="{"
        childNodes[1]: Comment[29,37] value="x"
        childNodes[2]: Text[37,41] value="%v%}"
      childNodes[3]: Text[45,46] value="\n"
      childNodes[4]: Element[46,65] name="p" name[47,48] content[49,61] startTag[46,49] endTag[61,65]
        childNodes[0]: Text[49,50] value="$"
        childNodes[1]: Comment[50,58] value="x"
        childNodes[2]: Text[58,61] value="{v}"
      childNodes[5]: Text[65,66] value="\n"
      childNodes[6]: Element[66,89] name="p" name[67,68] content[69,85] startTag[66,69] endTag[85,89]
        childNodes[0]: Text[69,74] value="{{a}}"
        childNodes[1]: Comment[74,82] value="x"
        childNodes[2]: Text[82,85] value="{b}"
      childNodes[7]: Text[89,90] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>{<!--x-->{value}}</p>
<p>{<!--x-->%v%}</p>
<p>$<!--x-->{v}</p>
<p>{{a}}<!--x-->{b}</p>

```

## prints {"mode":"minify"}: code

```
<p>&#123;{value}}</p>
<p>&#123;%v%}</p>
<p>&#36;{v}</p>
<p>{{a}}{b}</p>

```
