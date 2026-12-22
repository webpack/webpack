## tokenizes: tokens

```
comment[0,24|4,21|0,4]<!-- text[24,26] doctype[26,41|36,40|-1,-1|-1,-1] text[41,42] open[42,48|43,47] text[48,51] open[51,57|52,56] open[57,64|58,63] text[64,69] close[69,77|71,76] close[77,84|79,83] open[84,90|85,89] attr[95,100|102,112|101,102|112,113]" attr[114,123|125,132|124,125|132,133]" open[90,134|91,94] text[134,139] close[139,145|141,144] text[145,149] close[149,156|151,155] text[156,158] close[158,165|160,164] text[165,166] end=166
```

## parses: tree

```
Document[0,166]
  childNodes[0]: Comment[0,24] value=" prettier-ignore "
  childNodes[1]: Doctype[26,41] name="html"
  childNodes[2]: Element[42,166] name="html" name[43,47] content[48,166] startTag[42,48]
    childNodes[0]: Element[51,77] name="head" name[52,56] content[57,77] startTag[51,57]
      childNodes: Element[57,77] name="title" name[58,63] content[64,69] startTag[57,64] endTag[69,77]
        childNodes: Text[64,69] value="title"
    childNodes[1]: Element[84,166] name="body" name[85,89] content[90,166] startTag[84,90]
      childNodes[0]: Element[90,145] name="div" name[91,94] content[134,139] startTag[90,134] endTag[139,145]
        attributes[0]: Attribute[95,113] name="class" value="long class" name[95,100] value[102,112]
        attributes[1]: Attribute[114,133] name="data-kind" value="example" name[114,123] value[125,132]
        childNodes: Text[134,139] value="value"
      childNodes[1]: Text[145,166] value="last\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!-- prettier-ignore -->

<!doctype html>
<html>
  <head><title>title</title></head><body
    ><div class="long class" data-kind="example">value</div>last</body
  >

</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>title</title></head><body><div class="long class" data-kind=example>value</div>last


</body></html>
```

## prints {"mode":"beautify","printWidth":25}: code

```
<!-- prettier-ignore -->

<!doctype html>
<html>
  <head
    ><title
      >title</title
    ></head
  ><body
    ><div
      class="long class"
      data-kind="example"
      >value</div
    >last</body
  >

</html>

```

## prints {"mode":"copy"}: code

```
<!-- prettier-ignore -->

<!doctype html>
<html>
  <head><title>title</title></head><body><div class="long class" data-kind="example">value</div>last</body>

</html>

```
