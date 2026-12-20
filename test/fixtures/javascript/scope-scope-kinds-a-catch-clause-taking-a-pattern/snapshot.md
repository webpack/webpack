## tokenizes: tokens

```
try[0,3] {[4,5] name[6,7] }[8,9] catch[10,15] ([16,17] {[17,18] name[19,20] ,[20,21] name[22,23] :[23,24] [[25,26] name[26,27] ][27,28] =[29,30] name[31,32] }[33,34] )[34,35] {[36,37] name[38,39] ;[39,40] name[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: TryStatement[0,45]
    block: BlockStatement[4,9]
      body: ExpressionStatement[6,7]
        expression: Identifier[6,7] name="a"
    handler: CatchClause[10,45]
      param: ObjectPattern[17,34]
        properties[0]: Property[19,20] shorthand kind="init"
          key: Identifier[19,20] name="m"
          value: Identifier[19,20] name="m"
        properties[1]: Property[22,32] kind="init"
          key: Identifier[22,23] name="s"
          value: AssignmentPattern[25,32]
            left: ArrayPattern[25,28]
              elements: Identifier[26,27] name="t"
            right: Identifier[31,32] name="u"
      body: BlockStatement[36,45]
        body[0]: ExpressionStatement[38,40]
          expression: Identifier[38,39] name="m"
        body[1]: ExpressionStatement[41,43]
          expression: Identifier[41,42] name="t"
```

## prints {"mode":"beautify"}: code

```
try {
  a;
} catch ({ m, s: [t] = u }) {
  m;
  t;
}
```

## prints {"mode":"minify"}: code

```
try{a}catch({m,s:[t]=u}){m;t}
```

## prints {"mode":"copy"}: code

```
try { a } catch ({ m, s: [t] = u }) { m; t; }
```
