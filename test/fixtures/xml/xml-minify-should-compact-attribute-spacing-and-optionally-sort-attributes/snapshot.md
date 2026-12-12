## tokenizes: tokens

```
attr[6,11|15,41|14,15|41,42]" attr[43,50|54,61|53,54|61,62]" open[0,63|1,4] attr[69,70|74,75|73,74|75,76]" attr[77,82|86,99|85,86|99,100]" attr[101,102|106,107|105,106|107,108]" open[63,111|64,68|109,110]/ close[111,117|113,116] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,117] name="svg" name[1,4] content[63,111] startTag[0,63] endTag[111,117]
    attributes[0]: Attribute[6,42] name="xmlns" value="http://www.w3.org/2000/svg" name[6,11] value[15,41]
    attributes[1]: Attribute[43,62] name="viewBox" value="0 0 1 1" name[43,50] value[54,61]
    childNodes: Element[63,111] name="path" selfClosing name[64,68] content[111,111] startTag[63,111]
      attributes[0]: Attribute[69,76] name="z" value="1" name[69,70] value[74,75]
      attributes[1]: Attribute[77,100] name="style" value="fill: #ff0000" name[77,82] value[86,99]
      attributes[2]: Attribute[101,108] name="a" value="2" name[101,102] value[106,107]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns = "http://www.w3.org/2000/svg" viewBox = "0 0 1 1"><path z = "1" style = "fill: #ff0000" a = "2"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path z="1" style="fill: #ff0000" a="2"/></svg>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg"><path a="2" style="fill: #ff0000" z="1"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path z="1" style="fill:red" a="2"/></svg>
```

## prints {"mode":"minify","sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg"><path a="2" style="fill:red" z="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg  xmlns = "http://www.w3.org/2000/svg" viewBox = "0 0 1 1"><path z = "1" style = "fill: #ff0000" a = "2" /></svg>
```
