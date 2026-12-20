## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] attr[29,33|34,40] open[22,41|23,28] open[41,47|42,46] open[47,53|48,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,53] name="table" name[16,21] content[22,53] startTag[15,22]
        childNodes[0]: Element[22,41] name="input" selfClosing name[23,28] content[41,41] startTag[22,41]
          attributes: Attribute[29,40] name="type" value="hidden" name[29,33] value[34,40]
        childNodes[1]: Element[41,47] name="form" name[42,46] content[47,47] startTag[41,47]
```

## parses: errors

```
warning[22,41]:unexpected-hidden-input-in-table warning[41,47]:unexpected-form-in-table warning[47,53]:unexpected-form-in-table warning[53,53]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><table><input type="hidden" /><form></form></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><input type=hidden><form></form></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><input type=hidden><form><form>
```
