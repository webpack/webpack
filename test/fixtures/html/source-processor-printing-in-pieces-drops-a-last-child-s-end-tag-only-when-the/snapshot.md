## tokenizes: tokens

```
open[0,8|1,7] open[8,18|9,17] open[18,26|19,25] text[26,27] close[27,36|29,35] close[36,47|38,46] close[47,56|49,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="select" name[1,7] content[8,47] startTag[0,8] endTag[47,56]
        childNodes: Element[8,47] name="optgroup" name[9,17] content[18,36] startTag[8,18] endTag[36,47]
          childNodes: Element[18,36] name="option" name[19,25] content[26,27] startTag[18,26] endTag[27,36]
            childNodes: Text[26,27] value="a"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select><optgroup><option>a</option></optgroup></select>
```

## prints {"mode":"minify"}: code

```
<select><optgroup><option>a</select>
```
