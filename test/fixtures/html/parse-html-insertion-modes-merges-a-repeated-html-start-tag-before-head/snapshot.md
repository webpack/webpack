## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|35,37] open[21,38|22,26] open[38,47|39,46] close[47,57|49,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,57] name="html" name[16,20] content[21,57] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[38,57] name="xyz:abc" name[39,46] content[47,47] startTag[38,47] endTag[47,57]
    attributes: Attribute[27,37] name="abc:def" value="gh" name[27,34] value[35,37]
```

## parses: errors

```
warning[21,38]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html abc:def="gh"><xyz:abc></xyz:abc></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html abc:def=gh><xyz:abc></xyz:abc></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><html abc:def=gh><xyz:abc></xyz:abc>
```
