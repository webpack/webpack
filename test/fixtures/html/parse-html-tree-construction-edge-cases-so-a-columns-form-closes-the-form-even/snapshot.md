## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] text[11,12] close[12,19|14,18] text[19,20] open[20,27|21,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,27] name="div" name[7,10] content[11,27] startTag[6,11]
          childNodes[0]: Text[11,20] value="xy"
          childNodes[1]: Element[20,27] name="input" selfClosing name[21,26] content[27,27] startTag[20,27]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[12,19]:end-tag-too-early-ignored warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form><div>xy<input /></div></form>
```

## prints {"mode":"copy"}: code

```
<form><div>x</form>y<input>
```

## prints {"mode":"minify"}: code

```
<form><div>xy<input></div></form>
```
