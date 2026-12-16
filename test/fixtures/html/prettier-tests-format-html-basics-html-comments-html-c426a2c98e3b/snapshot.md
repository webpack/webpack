## tokenizes: tokens

```
comment[0,39|4,36|0,4]<!-- text[39,40] open[40,46|41,45] text[46,49] open[49,55|50,54] text[55,60] attr[63,67|69,70|68,69|70,71]" open[60,72|61,62] text[72,78] close[78,82|80,81] text[82,87] attr[92,98|-1,-1] attr[99,104|106,109|105,106|109,110]" attr[111,113|114,117] open[87,118|88,91] close[118,124|120,123] text[124,127] close[127,134|129,133] text[134,135] close[135,142|137,141] text[142,143] end=143
```

## parses: tree

```
Document[0,143]
  childNodes[0]: Comment[0,39] value=" htmlhint attr-lowercase: false "
  childNodes[1]: Element[40,143] name="html" name[41,45] content[46,143] startTag[40,46]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[49,143] name="body" name[50,54] content[55,143] startTag[49,55]
      childNodes[0]: Text[55,60] value="\n    "
      childNodes[1]: Element[60,82] name="a" name[61,62] content[72,78] startTag[60,72] endTag[78,82]
        attributes: Attribute[63,71] name="href" value="#" name[63,67] value[69,70]
        childNodes: Text[72,78] value="Anchor"
      childNodes[2]: Text[82,87] value="\n    "
      childNodes[3]: Element[87,124] name="div" name[88,91] content[118,118] startTag[87,118] endTag[118,124]
        attributes[0]: Attribute[92,98] name="hidden" name[92,98]
        attributes[1]: Attribute[99,110] name="class" value="foo" name[99,104] value[106,109]
        attributes[2]: Attribute[111,117] name="id" value="bar" name[111,113] value[114,117]
      childNodes[4]: Text[124,143] value="\n  \n\n"
```

## parses: errors

```
warning[40,46]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- htmlhint attr-lowercase: false -->
<html>
  <body>
    <a href="#">Anchor</a>
    <div hidden class="foo" id="bar"></div>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<body>
    <a href=#>Anchor</a>
    <div hidden class=foo id=bar></div>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!-- htmlhint attr-lowercase: false -->
<html>
  <body>
    <a href="#">Anchor</a>
    <div hidden class="foo" id=bar></div>
  </body>
</html>

```
