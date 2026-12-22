## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"visit":{"types":["Ident"],"fields":["startOf:block","endOf:block","startOf:name","endOf:name","startOf:value","endOf:value"],"exit":false}}: visits

```
Ident[0,1] startOf:block=-1 endOf:block=-1 startOf:name=-1 endOf:name=-1 startOf:value=-1 endOf:value=-1
Ident[4,5] startOf:block=-1 endOf:block=-1 startOf:name=-1 endOf:name=-1 startOf:value=-1 endOf:value=-1
```

## prints {"visit":{"fixture":"empty"}}: visits

```
["visitors","Declaration","Ident"]
["Ident",["name",[],""],["value",[],"a"],["childCount",[],0],["children",[],[]],["flag",[2],false],["flag",[1],false],["flag",[4],false],["rangeOf",[2],null],["rangeOf",[3],null],["textOf",[1],null]]
["Declaration",["name",[],"b"],["value",[],""],["childCount",[],1],["children",[],[{"@":1}]],["flag",[2],false],["flag",[1],false],["flag",[4],false],["rangeOf",[2],[4,5]],["rangeOf",[3],null],["textOf",[1],"b"]]
["Ident",["name",[],""],["value",[],"c"],["childCount",[],0],["children",[],[]],["flag",[2],false],["flag",[1],false],["flag",[4],false],["rangeOf",[2],null],["rangeOf",[3],null],["textOf",[1],null]]
```

## prints {"visit":{"fixture":"leaf"}}: visits

```
["visitors","Declaration"]
["Declaration",["child",[0],{"@":1}],["fieldCount",[3,{"@":1}],0],["child",[0],{"@":1}],["children",[{"@":1}],[]]]
```

## prints {"mode":"minify","as":"bogus"}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"d{e:f}"]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"declarations"},"d{e:f}"]}]}}: visits

```
QualifiedRule[0,6] !insert: css syntax: "d{e:f}" does not read as a QualifiedRule's declarations
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"value"},{"node":"parent"}]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"value"},{"node":"parent"}]}]}}: visits

```
Declaration[2,5] !insert: css syntax: a QualifiedRule cannot be put inside itself
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setName","args":["x"]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setName","args":["x"]}]}}: visits

```
Ident[0,1] !setName: css syntax: an Ident has no name
Ident[4,5] !setName: css syntax: an Ident has no name
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setText","args":[{"Part":"value"},"x"]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setText","args":[{"Part":"value"},"x"]}]}}: visits

```
Declaration[2,5] !setText: css syntax: a Declaration has no text part 2
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setValue","args":[1]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setValue","args":[1]}]}}: visits

```
Ident[0,1] !setValue: css syntax: an Ident holds no 1
Ident[4,5] !setValue: css syntax: an Ident holds no 1
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setName","args":[""]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setName","args":[""]}]}}: visits

```
Declaration[2,5] !setName: css syntax: "" is no name
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setFlag","args":[{"Flag":"important"},true]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Ident"],"exit":false,"at":[{"type":"Ident","do":"setFlag","args":[{"Flag":"important"},true]}]}}: visits

```
Ident[0,1] !setFlag: css syntax: an Ident has no flag 1
Ident[4,5] !setFlag: css syntax: an Ident has no flag 1
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setFlag","args":[{"Flag":"integer"},true]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"setFlag","args":[{"Flag":"integer"},true]}]}}: visits

```
Declaration[2,5] !setFlag: css syntax: a Declaration has no flag 2
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"rules"},"x"]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"rules"},"x"]}]}}: visits

```
Declaration[2,5] !insert: css syntax: a Declaration has no field rules
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"value"},0]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["Declaration"],"exit":false,"at":[{"type":"Declaration","do":"insert","args":[{"Field":"value"},0]}]}}: visits

```
Declaration[2,5] !insert: css syntax: a Declaration's value hold no hole
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["after",{"node":"declarations"}]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":["after",{"node":"declarations"}]}]}}: visits

```
QualifiedRule[0,6] !insert: css syntax: a Stylesheet's rules hold no Declaration
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"rules"},{"node":"declarations"}]}]}}: code

```
a{b:c}
```

## prints {"mode":"minify","visit":{"types":["QualifiedRule"],"exit":false,"at":[{"type":"QualifiedRule","do":"insert","args":[{"Field":"rules"},{"node":"declarations"}]}]}}: visits

```
QualifiedRule[0,6] !insert: css syntax: a QualifiedRule's rules hold no Declaration
```
