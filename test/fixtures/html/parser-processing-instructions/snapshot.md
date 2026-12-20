## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,31] comment[31,46|32,45|31,32]< text[46,48] comment[48,77|49,76|48,49]< text[77,79] comment[79,107|80,106|79,80]< text[107,109] comment[109,140|110,139|109,110]< warning[144,147]:disallowed-processing-instruction-target text[140,142] comment[142,163|143,162|142,143]< warning[167,168]:invalid-first-character-of-processing-instruction-target text[163,165] comment[165,178|166,177|165,166]< text[178,179] close[179,186|181,185] text[186,187] close[187,194|189,193] text[194,195] error[206,206]:eof-in-processing-instruction comment[195,206|196,206|195,196]< end=206
```

## parses: tree

```
Document[0,206]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,206] name="html" name[17,21] content[22,206] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,206] name="body" name[24,28] content[29,206] startTag[23,29]
      childNodes[0]: Text[29,31] value="\n\t"
      childNodes[1]: ProcessingInstruction[31,46] name="instruction"
      childNodes[2]: Text[46,48] value="\n\t"
      childNodes[3]: ProcessingInstruction[48,77] name="instruction" value="data and more"
      childNodes[4]: Text[77,79] value="\n\t"
      childNodes[5]: ProcessingInstruction[79,107] name="instruction" value="? still data"
      childNodes[6]: Text[107,109] value="\n\t"
      childNodes[7]: ProcessingInstruction[109,140] name="instruction" value="terminated by gt"
      childNodes[8]: Text[140,142] value="\n\t"
      childNodes[9]: Comment[142,163] value="?xml version=\"1.0\"?"
      childNodes[10]: Text[163,165] value="\n\t"
      childNodes[11]: Comment[165,178] value="?1st-place?"
      childNodes[12]: Text[178,195] value="\n\n\n"
```

## parses: errors

```
warning[144,147]:disallowed-processing-instruction-target warning[167,168]:invalid-first-character-of-processing-instruction-target error[206,206]:eof-in-processing-instruction
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html><body>
	<?instruction?>
	<?instruction data and more?>
	<?instruction ? still data?>
	<?instruction terminated by gt>
	<?xml version="1.0"?>
	<?1st-place?>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
	<?instruction?>
	<?instruction data and more?>
	<?instruction ? still data?>
	<?instruction terminated by gt>
	<?xml version="1.0"?>
	<?1st-place?>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<body>
	<?instruction?>
	<?instruction data and more?>
	<?instruction ? still data?>
	<?instruction terminated by gt>
	<?xml version="1.0"?>
	<?1st-place?>
</body>
</html>
<?dangling

```
