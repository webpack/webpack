## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] switch[23,29] ([29,30] num[30,31] )[31,32] {[33,34] case[39,43] num[44,45] :[45,46] {[53,54] {[63,64] }[64,65] name[74,79] name[80,85] name[86,87] =[88,89] name[90,93] ([93,94] )[94,95] ;[95,96] }[103,104] default[109,116] :[116,117] {[124,125] {[134,135] }[135,136] name[145,150] name[151,156] name[157,158] =[159,160] name[161,164] ([164,165] )[165,166] ;[166,167] }[174,175] }[178,179] }[180,181] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body: FunctionDeclaration[0,181] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,181]
      body: SwitchStatement[23,179]
        discriminant: Literal[30,31] value=1 raw="1"
        cases[0]: SwitchCase[39,104]
          test: Literal[44,45] value=1 raw="1"
          consequent: BlockStatement[53,104]
            body[0]: BlockStatement[63,65]
            body[1]: VariableDeclaration[74,96] kind="await using"
              declarations: VariableDeclarator[86,95]
                id: Identifier[86,87] name="x"
                init: CallExpression[90,95]
                  callee: Identifier[90,93] name="bar"
        cases[1]: SwitchCase[109,175]
          consequent: BlockStatement[124,175]
            body[0]: BlockStatement[134,136]
            body[1]: VariableDeclaration[145,167] kind="await using"
              declarations: VariableDeclarator[157,166]
                id: Identifier[157,158] name="x"
                init: CallExpression[161,166]
                  callee: Identifier[161,164] name="bar"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  switch (1) {
    case 1:
    {
      {}
      await using x = bar();
    }
    default:
    {
      {}
      await using x = bar();
    }
  }
}
```

## prints {"mode":"minify"}: code

```
async function f(){switch(1){case 1:{{}await using x=bar()}default:{{}await using x=bar()}}}
```

## prints {"mode":"copy"}: code

```
async function f() {
  switch(1) {
    case 1:
      {
        {}
        await using x = bar();
      }
    default:
      {
        {}
        await using x = bar();
      }
  }
}

```
