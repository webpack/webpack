## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] text[16,17] open[17,25|18,24] open[25,33|26,32] text[33,34] open[34,42|35,41] open[42,50|43,49] text[50,51] open[51,59|52,58] open[59,67|60,66] text[67,68] open[68,76|69,75] open[76,84|77,83] text[84,85] open[85,93|86,92] open[93,101|94,100] text[101,102] open[102,110|103,109] open[110,118|111,117] text[118,119] open[119,127|120,126] end=127
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="select" name[1,7] content[8,17] startTag[0,8]
        childNodes: Element[8,17] name="option" name[9,15] content[16,17] startTag[8,16]
          childNodes: Text[16,17] value="A"
      childNodes[1]: Element[25,59] name="option" name[26,32] content[33,59] startTag[25,33]
        childNodes[0]: Text[33,34] value="B"
        childNodes[1]: Element[34,51] name="select" name[35,41] content[42,51] startTag[34,42]
          childNodes: Element[42,51] name="option" name[43,49] content[50,51] startTag[42,50]
            childNodes: Text[50,51] value="C"
      childNodes[2]: Element[59,93] name="option" name[60,66] content[67,93] startTag[59,67]
        childNodes[0]: Text[67,68] value="D"
        childNodes[1]: Element[68,85] name="select" name[69,75] content[76,85] startTag[68,76]
          childNodes: Element[76,85] name="option" name[77,83] content[84,85] startTag[76,84]
            childNodes: Text[84,85] value="E"
      childNodes[3]: Element[93,127] name="option" name[94,100] content[101,127] startTag[93,101]
        childNodes[0]: Text[101,102] value="F"
        childNodes[1]: Element[102,119] name="select" name[103,109] content[110,119] startTag[102,110]
          childNodes: Element[110,119] name="option" name[111,117] content[118,119] startTag[110,118]
            childNodes: Text[118,119] value="G"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[17,25]:unexpected-select-in-select warning[51,59]:unexpected-select-in-select warning[85,93]:unexpected-select-in-select warning[119,127]:unexpected-select-in-select
```

## prints {"mode":"minify"}: code

```
<select><option>A</select><option>B<select><option>C</select><option>D<select><option>E</select><option>F<select><option>G</select>
```

## prints {"mode":"beautify"}: code

```
<select><option>A</option></select><option>B<select><option>C</option></select></option><option>D<select><option>E</option></select></option><option>F<select><option>G</option></select></option>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="select" name[1,7] content[8,17] startTag[0,8]
        childNodes: Element[8,17] name="option" name[9,15] content[16,17] startTag[8,16]
          childNodes: Text[16,17] value="A"
      childNodes[1]: Element[25,59] name="option" name[26,32] content[33,59] startTag[25,33]
        childNodes[0]: Text[33,34] value="B"
        childNodes[1]: Element[34,51] name="select" name[35,41] content[42,51] startTag[34,42]
          childNodes: Element[42,51] name="option" name[43,49] content[50,51] startTag[42,50]
            childNodes: Text[50,51] value="C"
      childNodes[2]: Element[59,93] name="option" name[60,66] content[67,93] startTag[59,67]
        childNodes[0]: Text[67,68] value="D"
        childNodes[1]: Element[68,85] name="select" name[69,75] content[76,85] startTag[68,76]
          childNodes: Element[76,85] name="option" name[77,83] content[84,85] startTag[76,84]
            childNodes: Text[84,85] value="E"
      childNodes[3]: Element[93,127] name="option" name[94,100] content[101,127] startTag[93,101]
        childNodes[0]: Text[101,102] value="F"
        childNodes[1]: Element[102,119] name="select" name[103,109] content[110,119] startTag[102,110]
          childNodes: Element[110,119] name="option" name[111,117] content[118,119] startTag[110,118]
            childNodes: Text[118,119] value="G"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[17,25]:unexpected-select-in-select warning[51,59]:unexpected-select-in-select warning[85,93]:unexpected-select-in-select warning[119,127]:unexpected-select-in-select
```
