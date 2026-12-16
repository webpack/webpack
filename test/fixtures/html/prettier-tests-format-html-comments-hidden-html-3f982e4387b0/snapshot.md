## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,27] open[27,33|28,32] text[33,43] comment[43,67|47,64|43,47]<!-- text[67,76] comment[76,102|80,99|76,80]<!-- text[102,111] comment[111,139|115,136|111,115]<!-- text[139,148] comment[148,184|152,181|148,152]<!-- text[184,193] open[193,196|194,195] text[196,216] close[216,220|218,219] text[220,229] comment[229,279|233,276|229,233]<!-- text[279,285] close[285,292|287,291] text[292,293] close[293,300|295,299] text[300,301] end=301
```

## parses: tree

```
Document[0,301]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,301] name="html" name[17,21] content[22,301] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[27,301] name="body" name[28,32] content[33,301] startTag[27,33]
      childNodes[0]: Text[33,43] value="\n\n        "
      childNodes[1]: Comment[43,67] value="This is a comment"
      childNodes[2]: Text[67,76] value="\n        "
      childNodes[3]: Comment[76,102] value=" This is a comment "
      childNodes[4]: Text[102,111] value="\n        "
      childNodes[5]: Comment[111,139] value="  This is a comment  "
      childNodes[6]: Text[139,148] value="\n        "
      childNodes[7]: Comment[148,184] value="   This   is   a   comment   "
      childNodes[8]: Text[184,193] value="\n        "
      childNodes[9]: Element[193,220] name="p" name[194,195] content[196,216] startTag[193,196] endTag[216,220]
        childNodes: Text[196,216] value="This is a paragraph."
      childNodes[10]: Text[220,229] value="\n        "
      childNodes[11]: Comment[229,279] value=" Comments are not displayed in the browser "
      childNodes[12]: Text[279,301] value="\n\n    \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
    <body>

        <!--This is a comment-->
        <!-- This is a comment -->
        <!--  This is a comment  -->
        <!--   This   is   a   comment   -->
        <p>This is a paragraph.</p>
        <!-- Comments are not displayed in the browser -->

    </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>

        
        
        
        
        <p>This is a paragraph.</p>
        

    

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
    <body>

        <!--This is a comment-->
        <!-- This is a comment -->
        <!--  This is a comment  -->
        <!--   This   is   a   comment   -->
        <p>This is a paragraph.</p>
        <!-- Comments are not displayed in the browser -->

    </body>
</html>

```
