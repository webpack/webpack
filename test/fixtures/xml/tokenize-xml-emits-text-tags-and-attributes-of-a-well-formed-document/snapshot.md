## tokenizes: tokens

```
text[0,1] attr[4,5|7,8|6,7|8,9]" attr[10,11|13,14|12,13|14,15]' attr[16,17|21,22|20,21|22,23]" attr[24,25|29,30|28,29|30,31]' open[1,33|2,3|31,32]/ text[33,34] close[34,38|36,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[1,33] name="b" selfClosing name[2,3] content[33,33] startTag[1,33]
    attributes[0]: Attribute[4,9] name="c" value="1" name[4,5] value[7,8]
    attributes[1]: Attribute[10,15] name="d" value="2" name[10,11] value[13,14]
    attributes[2]: Attribute[16,23] name="e" value="3" name[16,17] value[21,22]
    attributes[3]: Attribute[24,31] name="f" value="4" name[24,25] value[29,30]
```

## prints {"mode":"beautify"}: code

```
"<b c=\"1\" d='2' e = \"3\" f\n=\r'4'/>"
```

## prints {"mode":"minify"}: code

```
<b c="1" d="2" e="3" f="4"/>
```

## prints {"mode":"copy"}: code

```
"a<b c=\"1\" d='2' e = \"3\"\tf\n=\r'4'/>t</b>"
```
