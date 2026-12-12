## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="option" name[1,7] content[8,16] startTag[0,8]
        childNodes: Element[8,16] name="style" name[9,14] content[15,16] startTag[8,15]
          childNodes: Text[15,16] value="@"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[16,16]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<option><style>@</style></option>
```

## prints {"mode":"minify"}: code

```
<option><style>@</style>
```

## prints {"mode":"copy"}: code

```
<option><style>@
```
