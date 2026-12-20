## tokenizes: tokens

```
export[0,6] name[7,10] {[11,12] name[13,14] :[14,15] name[16,17] ,[17,18] name[19,20] :[20,21] [[22,23] name[23,24] =[25,26] ([27,28] name[28,29] )[29,30] =>[31,33] name[34,35] ][35,36] }[37,38] =[39,40] name[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExportNamedDeclaration[0,43]
    declaration: VariableDeclaration[7,43] kind="let"
      declarations: VariableDeclarator[11,42]
        id: ObjectPattern[11,38]
          properties[0]: Property[13,17] kind="init"
            key: Identifier[13,14] name="x"
            value: Identifier[16,17] name="a"
          properties[1]: Property[19,36] kind="init"
            key: Identifier[19,20] name="b"
            value: ArrayPattern[22,36]
              elements: AssignmentPattern[23,35]
                left: Identifier[23,24] name="c"
                right: ArrowFunctionExpression[27,35] expression
                  params: Identifier[28,29] name="d"
                  body: Identifier[34,35] name="d"
        init: Identifier[41,42] name="o"
```

## prints {"mode":"beautify"}: code

```
export let { x: a, b: [c = (d) => d] } = o;
```

## prints {"mode":"minify"}: code

```
export let{x:a,b:[c=d=>d]}=o;
```

## prints {"mode":"copy"}: code

```
export let { x: a, b: [c = (d) => d] } = o;

```
