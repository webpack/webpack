## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] right-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] number[14,15]integer semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] whitespace[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,3] block[1,3]
    prelude: Ident[0,1] value="x"
  rules[1]: QualifiedRule[4,26] block[7,26]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    prelude[2]: Ident[6,7] value="b"
    declarations[0]: Declaration[8,15] name="width" name[8,13] value[14,15]
      value: Number[14,15] value=1 integer value[14,15]
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
  rules[2]: QualifiedRule[27,33] block[28,33]
    prelude: Ident[27,28] value="c"
    rules: QualifiedRule[29,32] block[30,32]
      prelude: Ident[29,30] value="d"
```

## prints {"mode":"beautify"}: code

```
x {
}
a b {
  width: 1;
  color: red;
}
c {
  d {
  }
}

```

## prints {"mode":"minify"}: code

```
a b{color:red;width:1}
```

## prints {"visit":{"fixture":"walk"}}: visits

```
["visitors","QualifiedRule"]
["QualifiedRule",["fieldNamed",[3,"color"],0],[".index",[],0],["children",[],[{"@":1}]],["source",[{"@":1}],"x"],["child",[0],{"@":1}],["child",[0],{"@":1}],["source",[{"@":1}],"x"],["child",[9],0],["fieldCount",[1],1],["fieldCount",[2],0],["fieldCount",[3],0],["fieldCount",[4],0],["field",[0,1],{"@":1}],["source",[{"@":1}],"x"],["field",[0,4],0],["field",[1,3],0],["field",[-1,3],0],["field",[5,3],0],["fieldNamed",[3,"nope"],0],[".node",[],{"@":2}],["source",[{"@":2}],"x{}"]]
["QualifiedRule",["fieldNamed",[3,"color"],{"@":1}],[".index",[],0],["children",[],[{"@":2},{"@":3},{"@":4}]],["source",[{"@":2}],"a"],["source",[{"@":3}]," "],["source",[{"@":4}],"b"],["child",[0],{"@":2}],["child",[0],{"@":2}],["source",[{"@":2}],"a"],["child",[9],0],["fieldCount",[1],3],["fieldCount",[2],0],["fieldCount",[3],2],["fieldCount",[4],0],["field",[0,1],{"@":2}],["source",[{"@":2}],"a"],["field",[0,4],0],["field",[1,3],{"@":1}],["field",[1,3],{"@":1}],["source",[{"@":1}],"color:red"],["field",[-1,3],0],["field",[5,3],0],["source",[{"@":1}],"color:red"],["fieldNamed",[3,"nope"],0],[".node",[],{"@":5}],["source",[{"@":5}],"a b{width:1;color:red}"]]
["QualifiedRule",["fieldNamed",[3,"color"],0],[".index",[],0],["children",[],[{"@":1}]],["source",[{"@":1}],"c"],["child",[0],{"@":1}],["child",[0],{"@":1}],["source",[{"@":1}],"c"],["child",[9],0],["fieldCount",[1],1],["fieldCount",[2],0],["fieldCount",[3],0],["fieldCount",[4],1],["field",[0,1],{"@":1}],["source",[{"@":1}],"c"],["field",[0,4],{"@":2}],["field",[0,4],{"@":2}],["source",[{"@":2}],"d{}"],["field",[1,3],0],["field",[-1,3],0],["field",[5,3],0],["fieldNamed",[3,"nope"],0],[".node",[],{"@":3}],["source",[{"@":3}],"c{d{}}"]]
["QualifiedRule",["fieldNamed",[3,"color"],0],[".index",[],0],["children",[],[{"@":1}]],["source",[{"@":1}],"d"],["child",[0],{"@":1}],["child",[0],{"@":1}],["source",[{"@":1}],"d"],["child",[9],0],["fieldCount",[1],1],["fieldCount",[2],0],["fieldCount",[3],0],["fieldCount",[4],0],["field",[0,1],{"@":1}],["source",[{"@":1}],"d"],["field",[0,4],0],["field",[1,3],0],["field",[-1,3],0],["field",[5,3],0],["fieldNamed",[3,"nope"],0],[".node",[],{"@":2}],["source",[{"@":2}],"d{}"]]
```

## prints {"mode":"copy"}: code

```
x{} a b{width:1;color:red} c{d{}}
```
