## tokenizes: tokens

```
attr[6,11|13,31|12,13|31,32]" attr[33,39|41,57|40,41|57,58]" attr[59,64|66,80|65,66|80,81]" open[0,82|1,5] text[82,88] open[88,91|89,90] text[91,96] close[96,100|98,99] text[100,101] comment[101,127|110,124|101,110]<![CDATA[ attr[134,139|141,159|140,141|159,160]" attr[161,167|169,191|168,169|191,192]" open[127,194|128,133|192,193]/ close[194,201|196,200] text[201,202] end=202
```

## parses: tree

```
Document[0,202]
  childNodes: Element[0,201] name="root" name[1,5] content[82,194] startTag[0,82] endTag[194,201]
    attributes[0]: Attribute[6,32] name="first" value="first second third" name[6,11] value[13,31]
    attributes[1]: Attribute[33,58] name="second" value="a quoted > value" name[33,39] value[41,57]
    attributes[2]: Attribute[59,81] name="lines" value="first   second" name[59,64] value[66,80]
    childNodes[0]: Text[82,88] value="Hello "
    childNodes[1]: Element[88,100] name="b" name[89,90] content[91,96] startTag[88,91] endTag[96,100]
      childNodes: Text[91,96] value="world"
    childNodes[2]: Text[100,127] value="!first\n  second"
    childNodes[3]: Element[127,194] name="child" selfClosing name[128,133] content[194,194] startTag[127,194]
      attributes[0]: Attribute[134,160] name="first" value="first second third" name[134,139] value[141,159]
      attributes[1]: Attribute[161,192] name="second" value="another long attribute" name[161,167] value[169,191]
```

## prints {"mode":"beautify"}: code

```
<root first="first second third" second="a quoted > value" lines="first
  second">Hello <b>world</b>!<![CDATA[first
  second]]><child first="first second third" second="another long attribute"/></root>
```

## prints {"mode":"minify"}: code

```
<root first="first second third" second="a quoted > value" lines="first   second">Hello <b>world</b>!first
  second<child first="first second third" second="another long attribute"/></root>
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4}: code

```
<root
    first="first second third"
    second="a quoted > value"
    lines="first
  second"
>Hello <b>world</b>!<![CDATA[first
  second]]><child
    first="first second third"
    second="another long attribute"
/></root>
```

## prints {"mode":"minify","printWidth":10,"tabWidth":8}: code

```
<root first="first second third" second="a quoted > value" lines="first   second">Hello <b>world</b>!first
  second<child first="first second third" second="another long attribute"/></root>
```

## prints {"mode":"copy"}: code

```
<root first="first second third" second="a quoted > value" lines="first
  second">Hello <b>world</b>!<![CDATA[first
  second]]><child first="first second third" second="another long attribute"/></root>

```
