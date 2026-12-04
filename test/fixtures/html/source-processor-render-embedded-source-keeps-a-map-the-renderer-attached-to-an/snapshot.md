## tokenizes: tokens

```
open[0,5|1,4] text[5,8] open[8,15|9,14] text[15,37] close[37,45|39,44] text[45,48] open[48,56|49,55] text[56,69] close[69,78|71,77] text[78,79] close[79,85|81,84] end=85
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,85] name="div" name[1,4] content[5,79] startTag[0,5] endTag[79,85]
        childNodes[0]: Text[5,8] value="\n  "
        childNodes[1]: Element[8,45] name="style" name[9,14] content[15,37] startTag[8,15] endTag[37,45]
          childNodes: Text[15,37] value="  .a { color : red }  "
        childNodes[2]: Text[45,48] value="\n  "
        childNodes[3]: Element[48,78] name="script" name[49,55] content[56,69] startTag[48,56] endTag[69,78]
          childNodes: Text[56,69] value="  var a = 1  "
        childNodes[4]: Text[78,79] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div>
  <style>  .a { color : red }  </style>
  <script>  var a = 1  </script>
</div>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":".a{color:red}\n/*# sourceMappingURL=data:application/json;base64,e30= */","javascript/script":"var a=1\n//# sourceMappingURL=data:application/json;base64,e30="}}}: code

```
<div>
  <style>.a{color:red}
/*# sourceMappingURL=data:application/json;base64,e30= */</style>
  <script>var a=1
//# sourceMappingURL=data:application/json;base64,e30=</script>
</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<div>
  <style>  .a { color : red }  </style>
  <script>  var a = 1  </script>
</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"  .a { color : red }  " javascript/script:"  var a = 1  "
```
