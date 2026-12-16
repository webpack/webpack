## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,32|26,31] text[32,36] close[36,44|38,43] text[44,47] open[47,55|48,54] text[55,61] close[61,70|63,69] text[70,71] close[71,78|73,77] text[78,79] end=79
```

## parses: tree

```
Document[0,79]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[16,71] name="head" name[17,21] content[22,71] startTag[16,22]
      childNodes[0]: Text[22,25] value="\n  "
      childNodes[1]: Element[25,44] name="style" name[26,31] content[32,36] startTag[25,32] endTag[36,44]
        childNodes: Text[32,36] value="a {}"
      childNodes[2]: Text[44,47] value="\n  "
      childNodes[3]: Element[47,70] name="script" name[48,54] content[55,61] startTag[47,55] endTag[61,70]
        childNodes: Text[55,61] value="1  + 2"
      childNodes[4]: Text[70,71] value="\n"
    childNodes[1]: Text[78,79] value="\n"
    childNodes[2]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<head>
  <style>a {}</style>
  <script>1  + 2</script>
</head>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><style>a {}</style><script>1  + 2</script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<head>
  <style>a {}</style>
  <script>1  + 2</script>
</head>

```
