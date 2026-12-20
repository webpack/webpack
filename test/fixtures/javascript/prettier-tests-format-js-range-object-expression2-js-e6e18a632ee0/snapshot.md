## tokenizes: tokens

```
const[1,6] name[7,8] =[9,10] [[17,18] {[23,24] name[41,42] :[42,43] num[44,45] ,[45,46] }[51,52] ,[52,53] {[58,59] name[74,75] :[75,76] num[77,78] ,[78,79] name[94,95] :[95,96] num[96,97] }[102,103] ,[103,104] ][105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: VariableDeclaration[1,106] kind="const"
    declarations: VariableDeclarator[7,106]
      id: Identifier[7,8] name="y"
      init: ArrayExpression[17,106]
        elements[0]: ObjectExpression[23,52]
          properties: Property[41,45] kind="init"
            key: Identifier[41,42] name="a"
            value: Literal[44,45] value=1 raw="1"
        elements[1]: ObjectExpression[58,103]
          properties[0]: Property[74,78] kind="init"
            key: Identifier[74,75] name="a"
            value: Literal[77,78] value=1 raw="1"
          properties[1]: Property[94,97] kind="init"
            key: Identifier[94,95] name="b"
            value: Literal[96,97] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const y = [
  {
    a: 1,
  },
  {
    a: 1,
    b: 2,
  }
];
```

## prints {"mode":"minify"}: code

```
const y=[{a:1},{a:1,b:2}];
```

## prints {"mode":"copy"}: code

```

const y =       [
    {
                a: 1,
    },
    {
              a: 1,
              b:2
    },
]

```
