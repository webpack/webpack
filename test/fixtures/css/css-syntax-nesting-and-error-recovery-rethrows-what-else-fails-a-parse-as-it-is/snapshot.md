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
