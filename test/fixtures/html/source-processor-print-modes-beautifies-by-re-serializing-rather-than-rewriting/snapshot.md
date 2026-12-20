## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[20,22|23,24] attr[25,30|32,33|31,32|33,34]" open[15,35|16,19] comment[35,45|39,42|35,39]<!-- open[45,48|46,47] text[48,51] open[51,54|52,53] text[54,59] close[59,63|61,62] close[63,67|65,66] open[67,71|68,70] open[71,75|72,74] text[75,78] open[78,82|79,81] text[82,85] close[85,90|87,89] close[90,96|92,95] end=96
```

## parses: tree

```
Document[0,96]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,96] name="div" name[16,19] content[35,90] startTag[15,35] endTag[90,96]
        attributes[0]: Attribute[20,24] name="id" value="a" name[20,22] value[23,24]
        attributes[1]: Attribute[25,34] name="class" value="x" name[25,30] value[32,33]
        childNodes[0]: Comment[35,45] value=" c "
        childNodes[1]: Element[45,67] name="p" name[46,47] content[48,63] startTag[45,48] endTag[63,67]
          childNodes[0]: Text[48,51] value="hi "
          childNodes[1]: Element[51,63] name="b" name[52,53] content[54,59] startTag[51,54] endTag[59,63]
            childNodes: Text[54,59] value="there"
        childNodes[2]: Element[67,90] name="ul" name[68,70] content[71,85] startTag[67,71] endTag[85,90]
          childNodes[0]: Element[71,78] name="li" name[72,74] content[75,78] startTag[71,75]
            childNodes: Text[75,78] value="one"
          childNodes[1]: Element[78,85] name="li" name[79,81] content[82,85] startTag[78,82]
            childNodes: Text[82,85] value="two"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div id="a" class="x"
  ><!-- c --><p>hi <b>there</b></p
  ><ul><li>one</li><li>two</li></ul></div
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div id=a class=x><p>hi <b>there</b><ul><li>one<li>two</ul></div>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><div id=a class="x"><!-- c --><p>hi <b>there</b></p><ul><li>one<li>two</ul></div>
```
