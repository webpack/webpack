## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,151] close[151,159|153,158] attr[165,170|172,195|171,172|195,196]" open[159,198|160,164|196,197]/ close[198,204|200,203] end=204
```

## parses: tree

```
Document[0,204]
  childNodes: Element[0,204] name="svg" name[1,4] content[40,198] startTag[0,40] endTag[198,204]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,159] name="style" name[41,46] content[47,151] startTag[40,47] endTag[151,159]
      childNodes: Text[47,151] value="g > .b { fill: rgba(0,0,255,0.5) } @media (min-width: 0px) { .e { fill: red } } .p { user-select: none }"
    childNodes[1]: Element[159,198] name="rect" selfClosing name[160,164] content[198,198] startTag[159,198]
      attributes: Attribute[165,196] name="style" value="fill: rgba(255,0,0,0.5)" name[165,170] value[172,195]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g > .b { fill: rgba(0,0,255,0.5) } @media (min-width: 0px) { .e { fill: red } } .p { user-select: none }</style><rect style="fill: rgba(255,0,0,0.5)"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g>.b{fill:#0000ff80}@media (width>=0px){.e{fill:red}}.p{user-select:none}</style><rect style="fill:#ff000080"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 60","safari 10","ie 11"]}}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g>.b{fill:rgba(0,0,255,.5)}@media (min-width:0px){.e{fill:red}}.p{-webkit-user-select:none;-ms-user-select:none;user-select:none}</style><rect style="fill:rgba(255,0,0,.5)"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>g > .b { fill: rgba(0,0,255,0.5) } @media (min-width: 0px) { .e { fill: red } } .p { user-select: none }</style><rect style="fill: rgba(255,0,0,0.5)"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"g > .b { fill: rgba(0,0,255,0.5) } @media (min-width: 0px) { .e { fill: red } } .p { user-select: none }" css/block-contents:"fill: rgba(255,0,0,0.5)"
```
