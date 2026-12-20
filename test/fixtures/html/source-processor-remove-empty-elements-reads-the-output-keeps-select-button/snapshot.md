## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,51|35,50] close[51,60|53,59] open[60,68|61,67] text[68,69] close[69,78|71,77] close[78,87|80,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,87] name="select" name[1,7] content[8,78] startTag[0,8] endTag[78,87]
        childNodes[0]: Element[8,60] name="button" name[9,15] content[16,51] startTag[8,16] endTag[51,60]
          childNodes: Element[16,51] name="selectedcontent" name[17,32] content[33,33] startTag[16,33] endTag[33,51]
            childNodes: Text[68,69] value="a"
        childNodes[1]: Element[60,78] name="option" name[61,67] content[68,69] startTag[60,68] endTag[69,78]
          childNodes: Text[68,69] value="a"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option>a</option></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option>a</select>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<select><button><selectedcontent></selectedcontent></button><option>a</select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></selectedcontent></button><option>a</option></select>
```
