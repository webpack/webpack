## tokenizes: tokens

```
open[0,5|1,4] text[5,15] close[15,21|17,20] text[21,22] attr[30,34|36,42|35,36|42,43]" open[22,44|23,29] text[44,132] close[132,141|134,140] text[141,142] end=142
```

## parses: tree

```
Document[0,142]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
        childNodes: Text[5,15] value="bla bla\n\n\n"
      childNodes[1]: Text[21,22] value="\n"
      childNodes[2]: Element[22,141] name="script" name[23,29] content[44,132] startTag[22,44] endTag[132,141]
        attributes: Attribute[30,43] name="type" value="module" name[30,34] value[36,42]
        childNodes: Text[44,132] value="\n      import lib from './lib.js';\n  \n        function myFunction() { return 'foo'; }\n  "
      childNodes[3]: Text[141,142] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>bla bla


</div>
<script type="module">
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```

## prints {"mode":"minify"}: code

```
<div>bla bla


</div>
<script type=module>
      import lib from './lib.js';
  
        function myFunction() { return 'foo'; }
  </script>

```
