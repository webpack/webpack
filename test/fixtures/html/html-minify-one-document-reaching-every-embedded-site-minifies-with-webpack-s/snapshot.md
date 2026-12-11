## tokenizes: tokens

```
comment[0,10|4,7|0,4]<!-- open[10,17|11,16] text[17,38] close[38,46|40,45] open[46,49|47,48] text[49,59] close[59,63|61,62] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: Comment[0,10] value=" c "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[10,46] name="style" name[11,16] content[17,38] startTag[10,17] endTag[38,46]
        childNodes: Text[17,38] value=".s{ color : #ff0000 }"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[46,63] name="p" name[47,48] content[49,59] startTag[46,49] endTag[59,63]
        childNodes: Text[49,59] value="   deep   "
```

## parses: errors

```
warning[10,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- c --><style>.s{ color : #ff0000 }</style><p>   deep   </p>
```

## prints {"mode":"minify"}: code

```
<style>.s{ color : #ff0000 }</style><p>   deep   
```
