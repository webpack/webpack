## tokenizes: tokens

```
open[0,8|1,7] attr[18,23|25,26|24,25|26,27]" open[8,28|9,17] attr[36,44|46,54|45,46|54,55]" open[28,56|29,35] text[56,57] close[57,66|59,65] open[66,74|67,73] text[74,75] close[75,84|77,83] close[84,95|86,94] close[95,104|97,103] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,104] name="select" name[1,7] content[8,95] startTag[0,8] endTag[95,104]
        childNodes: Element[8,95] name="optgroup" name[9,17] content[28,84] startTag[8,28] endTag[84,95]
          attributes: Attribute[18,27] name="label" value="g" name[18,23] value[25,26]
          childNodes[0]: Element[28,66] name="option" name[29,35] content[56,57] startTag[28,56] endTag[57,66]
            attributes: Attribute[36,55] name="selected" value="selected" name[36,44] value[46,54]
            childNodes: Text[56,57] value="a"
          childNodes[1]: Element[66,84] name="option" name[67,73] content[74,75] startTag[66,74] endTag[75,84]
            childNodes: Text[74,75] value="b"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><optgroup label="g"
    ><option selected="selected">a</option
    ><option>b</option></optgroup
  ></select
>
```

## prints {"mode":"minify"}: code

```
<select><optgroup label=g><option selected>a<option>b</select>
```

## prints {"mode":"copy"}: code

```
<select><optgroup label="g"><option selected="selected">a</option><option>b</option></optgroup></select>
```
