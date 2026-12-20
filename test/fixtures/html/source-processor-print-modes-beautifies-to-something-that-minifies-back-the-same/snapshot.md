## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[20,22|23,24] attr[25,30|32,33|31,32|33,34]" open[15,35|16,19] comment[35,45|39,42|35,39]<!-- open[45,48|46,47] text[48,50] close[50,54|52,53] close[54,60|56,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,60] name="div" name[16,19] content[35,54] startTag[15,35] endTag[54,60]
        attributes[0]: Attribute[20,24] name="id" value="a" name[20,22] value[23,24]
        attributes[1]: Attribute[25,34] name="class" value="x" name[25,30] value[32,33]
        childNodes[0]: Comment[35,45] value=" c "
        childNodes[1]: Element[45,54] name="p" name[46,47] content[48,50] startTag[45,48] endTag[50,54]
          childNodes: Text[48,50] value="hi"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div id="a" class="x"><!-- c --><p>hi</p></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div id=a class=x><p>hi</div>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><div id=a class="x"><!-- c --><p>hi</p></div>
```
