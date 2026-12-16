## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[24,29|31,59|30,31|59,60]" attr[61,64|66,71|65,66|71,72]" open[16,74|17,23|72,73]/ text[74,75] end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[16,75] name="script" name[17,23] content[74,75] startTag[16,74]
        attributes[0]: Attribute[24,60] name="xmlns" value="http://www.w3.org/1999/xhtml" name[24,29] value[31,59]
        attributes[1]: Attribute[61,72] name="src" value="[...]" name[61,64] value[66,71]
        childNodes: Text[74,75] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[16,74]:non-void-html-element-start-tag-with-trailing-solidus warning[75,75]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<script xmlns="http://www.w3.org/1999/xhtml" src="[...]" />
</script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><script xmlns=http://www.w3.org/1999/xhtml src=[...]>
</script>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<script xmlns="http://www.w3.org/1999/xhtml" src="[...]"/>

```
