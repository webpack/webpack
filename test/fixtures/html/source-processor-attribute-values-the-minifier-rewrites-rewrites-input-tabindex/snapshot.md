## tokenizes: tokens

```
attr[7,15|17,19|16,17|19,20]' open[0,21|1,6] attr[28,36|38,41|37,38|41,42]' open[21,43|22,27] attr[50,59|61,64|60,61|64,65]' open[43,66|44,49] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="input" selfClosing name[1,6] content[21,21] startTag[0,21]
        attributes: Attribute[7,20] name="tabindex" value="-0" name[7,15] value[17,19]
      childNodes[1]: Element[21,43] name="input" selfClosing name[22,27] content[43,43] startTag[21,43]
        attributes: Attribute[28,42] name="tabindex" value="-07" name[28,36] value[38,41]
      childNodes[2]: Element[43,66] name="input" selfClosing name[44,49] content[66,66] startTag[43,66]
        attributes: Attribute[50,65] name="maxlength" value="1e3" name[50,59] value[61,64]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input tabindex="-0" /><input tabindex="-07" /><input maxlength="1e3" />
```

## prints {"mode":"minify"}: code

```
<input tabindex=0><input tabindex=-7><input maxlength=1e3>
```

## prints {"mode":"copy"}: code

```
<input tabindex='-0'><input tabindex='-07'><input maxlength='1e3'>
```
