## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] string[17,58|18,57] right-parenthesis[58,59] comment[59,65|61,63|59,61]/* right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,65] name="background" name[2,12] value[13,59]
      value: Function[13,59] name="url" name[13,16]
        value: String[17,58] value="data:image/svg+xml,<svg ><g ></g></svg>" value[18,57]
```

## prints {"mode":"minify"}: code

```
a{background:url("data:image/svg+xml,<svg ><g ></g></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
a{background:url("data:image/svg+xml,<svg ><g ></g></svg>")}
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
svg:"<svg ><g ></g></svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"svg":true}}}: code

```
a{background:url(data:image/svg+xml,<svg><g/></svg>)}
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"k\\d"}}}: code

```
a{background:url("data:image/svg+xml,<svg ><g ></g></svg>")}/*k1*/
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":{"name":"offers","async":true}}: code

```
a{background:url(data:image/svg+xml,<svg><g/></svg>)}
```

## prints {"print":"cssMinify","svg":true,"renderEmbeddedSource":{"name":"offers","async":true}}: offers

```
svg:"<svg ><g ></g></svg>"
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"background","do":"replace","with":"color:red"}]}}: code

```
a{color:red}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"fields":["name"],"exit":false,"at":[{"type":"Declaration","name":"background","do":"replace","with":"color:red"}]}}: visits

```
Declaration[2,65] name="background" !replace
Declaration[66,75] name="color"
```

## prints {"print":"cssMinify","minimizer":{"extractComments":{"regexp":"k\\d"},"sourceMap":"index.css.map","buffer":true}}: code

```
a{background:url("data:image/svg+xml,<svg ><g ></g></svg>")}
```

## prints {"print":"cssMinify","minimizer":{"extractComments":{"regexp":"k\\d"},"sourceMap":"index.css.map","buffer":true}}: minimizer

```
{"map":{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["a{background:url(\"data:image/svg+xml,<svg ><g ></g></svg>\")/*k1*/}"],"names":[],"mappings":"AAAA"},"extractedComments":["/*k1*/"]}
```

## parses {"entry":"parseARule","visit":true}: tree

```
QualifiedRule[0,66] block[1,66]
  prelude: Ident[0,1] value="a"
  declarations: Declaration[2,65] name="background" name[2,12] value[13,59]
    value: Function[13,59] name="url" name[13,16]
      value: String[17,58] value="data:image/svg+xml,<svg ><g ></g></svg>" value[18,57]
```

## parses {"entry":"parseARule","visit":true}: callbacks

```
comment[59,65|61,63|59,61]/*
```

## parses {"entry":"parseAComponentValue"}: tree

```
undefined
```

## parses {"entry":"SourceProcessor","options":{"recurseBlocks":false}}: visits

```
Comment[59,65] /Comment QualifiedRule[0,66] Ident[0,1] /Ident /QualifiedRule
```

## parses {"entry":"SourceProcessor","options":{"skip":{"types":["Whitespace"]}},"visit":{"types":["QualifiedRule","Declaration","Function"],"fields":["name","value","index","parent","childCount","fieldCount:declarations","flag:important","sourceOf:block"],"at":[{"type":"Declaration","do":"skipChildren"}]}}: visits

```
QualifiedRule[0,66] name="" value="" index=0 parent=null childCount=1 fieldCount:declarations=1 flag:important=false sourceOf:block="{background:url(\"data:image/svg+xml,<svg ><g ></g></svg>\")/*k1*/}"
Declaration[2,65] name="background" value="" index=0 parent="QualifiedRule" childCount=1 fieldCount:declarations=0 flag:important=false sourceOf:block=null !skipChildren
/Declaration
/QualifiedRule
```

## parses {"entry":"parseAListOfComponentValues","pos":2,"fields":["name","value","source","range"]}: tree

```
Ident[2,12] value="background"
Colon[12,13] value=":"
Function[13,59] name="url" name[13,16]
  value: String[17,58] value="data:image/svg+xml,<svg ><g ></g></svg>" value[18,57]
RightCurlyBracket[65,66] value="}"
```

## parses {"entry":"parseAListOfComponentValues","pos":2,"fields":["name","value","source","range"]}: errors

```
warning[65,66]:unexpected-right-curly-bracket
```

## parses {"entry":"parseAListOfComponentValues","pos":2,"fields":["name","value","source","range"]}: fields

```
Ident[2,12] name="" value="background" source="background" range=[2,12]
Colon[12,13] name="" value=":" source=":" range=[12,13]
Function[13,59] name="url" value="" source="url(\"data:image/svg+xml,<svg ><g ></g></svg>\")" range=[13,59]
  String[17,58] name="" value="data:image/svg+xml,<svg ><g ></g></svg>" source="\"data:image/svg+xml,<svg ><g ></g></svg>\"" range=[17,58]
RightCurlyBracket[65,66] name="" value="}" source="}" range=[65,66]
```
