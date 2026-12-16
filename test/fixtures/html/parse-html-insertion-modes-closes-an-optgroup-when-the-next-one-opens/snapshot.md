## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,33|24,32] open[33,41|34,40] open[41,51|42,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,51] name="select" name[16,22] content[23,51] startTag[15,23]
        childNodes[0]: Element[23,41] name="optgroup" name[24,32] content[33,41] startTag[23,33]
          childNodes: Element[33,41] name="option" name[34,40] content[41,41] startTag[33,41]
        childNodes[1]: Element[41,51] name="optgroup" name[42,50] content[51,51] startTag[41,51]
```

## parses: errors

```
warning[51,51]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><select
  ><optgroup><option></option></optgroup
  ><optgroup></optgroup></select
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><select><optgroup><option><optgroup></select>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><select><optgroup><option><optgroup>
```
