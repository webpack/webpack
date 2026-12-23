## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,28|29,38] open[15,39|16,20] open[39,47|40,46] text[47,79] close[79,88|81,87] open[88,96|89,95] text[96,115] close[115,124|117,123] text[124,125] end=125
```

## parses: tree

```
Document[0,125]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,39] name="meta" selfClosing name[16,20] content[39,39] startTag[15,39]
        attributes: Attribute[21,38] name="charset" value="shift_jis" name[21,28] value[29,38]
      childNodes[1]: Element[39,88] name="script" name[40,46] content[47,79] startTag[39,47] endTag[79,88]
        childNodes: Text[47,79] value="window.message = \"\\u00e9\\u3042\";"
      childNodes[2]: Element[88,124] name="script" name[89,95] content[96,115] startTag[88,96] endTag[115,124]
        childNodes: Text[96,115] value="window.output = 1 ;"
      childNodes[3]: Text[124,125] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><meta
  charset="shift_jis"
/><script
  >window.message = "\u00e9\u3042";</script
><script>window.output = 1 ;</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=shift_jis><script>window.message = "\u00e9\u3042";</script><script>window.output = 1 ;</script>
```

## prints {"print":"htmlMinify","javascript":{}}: code

```
<!doctype html><meta charset=shift_jis><script>window.message="\xe9\u3042";</script><script>window.output=1;</script>
```

## prints {"print":"htmlMinify","javascript":{"format":{"ascii_only":false}}}: code

```
<!doctype html><meta charset=shift_jis><script>window.message = "\u00e9\u3042";</script><script>window.output=1;</script>
```

## prints {"mode":"copy"}: code

```
<!doctype html><meta charset=shift_jis><script>window.message = "\u00e9\u3042";</script><script>window.output = 1 ;</script>

```
