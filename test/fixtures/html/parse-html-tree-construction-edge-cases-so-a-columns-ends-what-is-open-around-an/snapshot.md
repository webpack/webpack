## tokenizes: tokens

```
open[0,8|1,7] open[8,11|9,10] open[11,19|12,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="select" name[1,7] content[8,19] startTag[0,8]
        childNodes[0]: Element[8,11] name="p" name[9,10] content[11,11] startTag[8,11]
        childNodes[1]: Element[11,19] name="option" name[12,18] content[19,19] startTag[11,19]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><p></p><option></option></select>
```

## prints {"mode":"minify"}: code

```
<select><p></p><option></select>
```

## prints {"mode":"copy"}: code

```
<select><p><option>
```
