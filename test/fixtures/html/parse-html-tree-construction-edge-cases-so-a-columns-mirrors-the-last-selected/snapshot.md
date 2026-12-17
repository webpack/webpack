## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,51|35,50] close[51,60|53,59] open[60,70|61,69] text[70,71] open[71,79|72,78] text[79,80] attr[88,96|-1,-1] open[80,97|81,87] text[97,98] close[98,109|100,108] close[109,118|111,117] end=118
```

## parses: tree

```
Document[0,118]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,118] name="select" name[1,7] content[8,109] startTag[0,8] endTag[109,118]
        childNodes[0]: Element[8,60] name="button" name[9,15] content[16,51] startTag[8,16] endTag[51,60]
          childNodes: Element[16,51] name="selectedcontent" name[17,32] content[33,33] startTag[16,33] endTag[33,51]
            childNodes: Text[97,98] value="B"
        childNodes[1]: Element[60,109] name="optgroup" name[61,69] content[70,98] startTag[60,70] endTag[98,109]
          childNodes[0]: Text[70,71] value=" "
          childNodes[1]: Element[71,80] name="option" name[72,78] content[79,80] startTag[71,79]
            childNodes: Text[79,80] value="A"
          childNodes[2]: Element[80,98] name="option" name[81,87] content[97,98] startTag[80,97]
            attributes: Attribute[88,96] name="selected" name[88,96]
            childNodes: Text[97,98] value="B"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><optgroup> <option>A</option><option selected>B</option></optgroup></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><optgroup> <option>A<option selected>B</select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></selectedcontent></button><optgroup> <option>A<option selected>B</optgroup></select>
```
