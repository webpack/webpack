## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] open[22,25|23,24] text[25,26] open[26,33|27,32] text[33,36] close[36,44|38,43] text[44,45] comment[45,55|49,52|45,49]<!-- open[55,59|56,57|57,58]/ text[59,60] close[60,64|62,63] text[64,65] end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,64] name="r" name[23,24] content[25,60] startTag[22,25] endTag[60,64]
    childNodes[0]: Text[25,26] value="a"
    childNodes[1]: Element[26,44] name="style" name[27,32] content[33,36] startTag[26,33] endTag[36,44]
      childNodes: Text[33,36] value="b{}"
    childNodes[2]: Text[44,45] value="\n"
    childNodes[3]: Comment[45,55] value=" c "
    childNodes[4]: Element[55,59] name="e" selfClosing name[56,57] content[59,59] startTag[55,59]
    childNodes[5]: Text[59,60] value="d"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><r>a<style>b{}</style>
<!-- c --><e/>d</r>
```

## prints {"mode":"minify"}: code

```
<r>a<style>b{}</style>
<e/>d</r>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,65]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[22,64] name="r" name[23,24] content[25,60] startTag[22,25] endTag[60,64]
    childNodes[0]: Element[26,44] name="style" name[27,32] content[33,36] startTag[26,33] endTag[36,44]
    childNodes[1]: Comment[45,55] value=" c "
    childNodes[2]: Element[55,59] name="e" selfClosing name[56,57] content[59,59] startTag[55,59]
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<r>a<style>b{}</style>
<!-- c --><e/>d</r>

```
