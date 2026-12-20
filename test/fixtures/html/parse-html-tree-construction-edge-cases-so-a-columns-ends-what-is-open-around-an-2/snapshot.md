## tokenizes: tokens

```
open[0,8|1,7] open[8,18|9,17] open[18,26|19,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="select" name[1,7] content[8,26] startTag[0,8]
        childNodes: Element[8,26] name="optgroup" name[9,17] content[18,26] startTag[8,18]
          childNodes: Element[18,26] name="option" name[19,25] content[26,26] startTag[18,26]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><optgroup><option></option></optgroup></select>
```

## prints {"mode":"minify"}: code

```
<select><optgroup><option></select>
```

## prints {"mode":"copy"}: code

```
<select><optgroup><option>
```
