## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,105] close[105,113|107,112] text[113,118] open[118,126|119,125] text[126,222] close[222,231|224,230] text[231,236] attr[239,244|246,250|245,246|250,251]" attr[252,259|261,342|260,261|342,343]" open[236,344|237,238] text[344,362] close[362,366|364,365] text[366,367] close[367,373|369,372] text[373,374] end=374
```

## parses: tree

```
Document[0,374]
  childNodes: Element[0,373] name="svg" name[1,4] content[40,367] startTag[0,40] endTag[367,373]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,113] name="style" name[46,51] content[52,105] startTag[45,52] endTag[105,113]
      childNodes: Text[52,105] value="\n        .used { p: 1 }\n        .unused { p: 2 }\n    "
    childNodes[2]: Text[113,118] value="\n    "
    childNodes[3]: Element[118,231] name="script" name[119,125] content[126,222] startTag[118,126] endTag[222,231]
      childNodes: Text[126,222] value="\n        /* with usage.force=true script element does not prevent removing unused styles */\n    "
    childNodes[4]: Text[231,236] value="\n    "
    childNodes[5]: Element[236,366] name="g" name[237,238] content[344,362] startTag[236,344] endTag[362,366]
      attributes[0]: Attribute[239,251] name="class" value="used" name[239,244] value[246,250]
      attributes[1]: Attribute[252,343] name="onclick" value="/* with usage.force=true on* attributes doesn't prevent removing unused styles */" name[252,259] value[261,342]
      childNodes: Text[344,362] value="\n        test\n    "
    childNodes[6]: Text[366,367] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
    </style>
    <script>
        /* with usage.force=true script element does not prevent removing unused styles */
    </script>
    <g
  class="used"
  onclick="/* with usage.force=true on* attributes doesn't prevent removing unused styles */"
>
        test
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>.used{p:1}.unused{p:2}</style><script>
        /* with usage.force=true script element does not prevent removing unused styles */
    </script><g class="used" onclick="/* with usage.force=true on* attributes doesn't prevent removing unused styles */">
        test
    </g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
    </style>
    <script>
        /* with usage.force=true script element does not prevent removing unused styles */
    </script>
    <g class="used" onclick="/* with usage.force=true on* attributes doesn't prevent removing unused styles */">
        test
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        .used { p: 1 }
        .unused { p: 2 }
    </style>
    <script>
        /* with usage.force=true script element does not prevent removing unused styles */
    </script>
    <g class="used" onclick="/* with usage.force=true on* attributes doesn't prevent removing unused styles */">
        test
    </g>
</svg>

```
