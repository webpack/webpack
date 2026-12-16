## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,33] comment[33,126|37,123|33,37]<!-- text[126,130] comment[130,227|134,224|130,134]<!-- text[227,233] comment[233,334|237,331|233,237]<!-- text[334,338] close[338,345|340,344] text[345,346] close[346,353|348,352] text[353,354] end=354
```

## parses: tree

```
Document[0,354]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,354] name="html" name[17,21] content[22,354] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[25,354] name="body" name[26,30] content[31,354] startTag[25,31]
      childNodes[0]: Text[31,33] value="\n\n"
      childNodes[1]: Comment[33,126] value=" Do not display this at the moment\n<img border=\"0\" src=\"pic_trulli.jpg\" alt=\"Trulli\">\n"
      childNodes[2]: Text[126,130] value="\n\n  "
      childNodes[3]: Comment[130,227] value=" Do not display this at the moment\n  <img border=\"0\" src=\"pic_trulli.jpg\" alt=\"Trulli\">\n  "
      childNodes[4]: Text[227,233] value="\n\n    "
      childNodes[5]: Comment[233,334] value=" Do not display this at the moment\n    <img border=\"0\" src=\"pic_trulli.jpg\" alt=\"Trulli\">\n    "
      childNodes[6]: Text[334,354] value="\n\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <body>

<!-- Do not display this at the moment
<img border="0" src="pic_trulli.jpg" alt="Trulli">
-->

  <!-- Do not display this at the moment
  <img border="0" src="pic_trulli.jpg" alt="Trulli">
  -->

    <!-- Do not display this at the moment
    <img border="0" src="pic_trulli.jpg" alt="Trulli">
    -->

  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>



  

    

  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <body>

<!-- Do not display this at the moment
<img border="0" src="pic_trulli.jpg" alt="Trulli">
-->

  <!-- Do not display this at the moment
  <img border="0" src="pic_trulli.jpg" alt="Trulli">
  -->

    <!-- Do not display this at the moment
    <img border="0" src="pic_trulli.jpg" alt="Trulli">
    -->

  </body>
</html>

```
