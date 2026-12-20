## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] comment[22,73|24,71|22,24]<? text[73,74] attr[79,84|86,112|85,86|112,113]" attr[114,121|123,132|122,123|132,133]" open[74,134|75,78] text[134,137] open[137,145|138,144] comment[145,190|154,187|145,154]<![CDATA[ close[190,199|192,198] text[199,200] close[200,206|202,205] text[206,207] end=207
```

## parses: tree

```
Document[0,207]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: ProcessingInstruction[22,73] name="xml-stylesheet" value="type=\"text/css\" href=\"style.css\""
  childNodes[2]: Element[74,206] name="svg" name[75,78] content[134,200] startTag[74,134] endTag[200,206]
    attributes[0]: Attribute[79,113] name="xmlns" value="http://www.w3.org/2000/svg" name[79,84] value[86,112]
    attributes[1]: Attribute[114,133] name="viewBox" value="0 0 16 16" name[114,121] value[123,132]
    childNodes[0]: Text[134,137] value="\n  "
    childNodes[1]: Element[137,199] name="script" name[138,144] content[145,190] startTag[137,145] endTag[190,199]
      childNodes: Text[145,190] value="\n    const a = 1 < 2 && 3 > 1;\n  "
    childNodes[2]: Text[199,200] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><?xml-stylesheet type="text/css" href="style.css"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <script><![CDATA[
    const a = 1 < 2 && 3 > 1;
  ]]></script>
</svg>
```

## prints {"mode":"minify"}: code

```
<?xml-stylesheet type="text/css" href="style.css"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <script><![CDATA[
    const a = 1 < 2 && 3 > 1;
  ]]></script>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<?xml-stylesheet type="text/css" href="style.css"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <script><![CDATA[
    const a = 1 < 2 && 3 > 1;
  ]]></script>
</svg>

```
