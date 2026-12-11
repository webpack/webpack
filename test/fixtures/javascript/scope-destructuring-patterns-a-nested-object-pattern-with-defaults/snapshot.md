## tokenizes: tokens

```
var[0,3] {[4,5] name[6,7] :[7,8] {[9,10] name[11,12] :[12,13] [[14,15] name[15,16] =[17,18] name[19,20] ][20,21] =[22,23] name[24,25] }[26,27] =[28,29] name[30,31] }[32,33] =[34,35] name[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,38] kind="var"
    declarations: VariableDeclarator[4,37]
      id: ObjectPattern[4,33]
        properties: Property[6,31] kind="init"
          key: Identifier[6,7] name="a"
          value: AssignmentPattern[9,31]
            left: ObjectPattern[9,27]
              properties: Property[11,25] kind="init"
                key: Identifier[11,12] name="b"
                value: AssignmentPattern[14,25]
                  left: ArrayPattern[14,21]
                    elements: AssignmentPattern[15,20]
                      left: Identifier[15,16] name="c"
                      right: Identifier[19,20] name="d"
                  right: Identifier[24,25] name="e"
            right: Identifier[30,31] name="f"
      init: Identifier[36,37] name="g"
```

## prints {"mode":"beautify"}: code

```
var { a: { b: [c = d] = e } = f } = g;
```

## prints {"mode":"minify"}: code

```
var{a:{b:[c=d]=e}=f}=g;
```
