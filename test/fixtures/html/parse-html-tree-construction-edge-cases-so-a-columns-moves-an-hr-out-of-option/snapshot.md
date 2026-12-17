## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] text[16,17] open[17,27|18,26] open[27,35|28,34] text[35,36] open[36,40|37,39] open[40,48|41,47] text[48,49] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="select" name[1,7] content[8,49] startTag[0,8]
        childNodes[0]: Element[8,17] name="option" name[9,15] content[16,17] startTag[8,16]
          childNodes: Text[16,17] value="a"
        childNodes[1]: Element[17,36] name="optgroup" name[18,26] content[27,36] startTag[17,27]
          childNodes: Element[27,36] name="option" name[28,34] content[35,36] startTag[27,35]
            childNodes: Text[35,36] value="b"
        childNodes[2]: Element[36,40] name="hr" selfClosing name[37,39] content[40,40] startTag[36,40]
        childNodes[3]: Element[40,49] name="option" name[41,47] content[48,49] startTag[40,48]
          childNodes: Text[48,49] value="c"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[49,49]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><option>a</option
  ><optgroup><option>b</option></optgroup
  ><hr /><option>c</option></select
>
```

## prints {"mode":"minify"}: code

```
<select><option>a<optgroup><option>b</optgroup><hr><option>c</select>
```

## prints {"mode":"copy"}: code

```
<select><option>a<optgroup><option>b<hr><option>c
```
