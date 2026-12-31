## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] switch[23,29] ([29,30] num[30,31] )[31,32] {[33,34] case[39,43] num[44,45] :[45,46] for[47,50] ([50,51] name[51,56] name[57,62] name[63,64] =[65,66] name[67,70] ([70,71] )[71,72] ;[72,73] ;[73,74] )[74,75] ;[75,76] }[79,80] }[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[0,82] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,82]
      body: SwitchStatement[23,80]
        discriminant: Literal[30,31] value=1 raw="1"
        cases: SwitchCase[39,76]
          test: Literal[44,45] value=1 raw="1"
          consequent: ForStatement[47,76]
            init: VariableDeclaration[51,72] kind="await using"
              declarations: VariableDeclarator[63,72]
                id: Identifier[63,64] name="x"
                init: CallExpression[67,72]
                  callee: Identifier[67,70] name="bar"
            body: EmptyStatement[75,76]
```

## prints {"mode":"beautify"}: code

```
async function f() {
  switch (1) {
    case 1:
      for (await using x = bar(); ;) ;
  }
}
```

## prints {"mode":"minify"}: code

```
async function f(){switch(1){case 1:for(await using x=bar();;);}}
```

## prints {"mode":"copy"}: code

```
async function f() {
  switch(1) {
    case 1: for(await using x = bar();;);
  }
}

```
