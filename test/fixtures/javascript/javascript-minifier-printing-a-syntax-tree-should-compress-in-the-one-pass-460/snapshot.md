## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,17] name[18,19] =[19,20] num[20,21] ;[21,22] switch[22,28] ([28,29] name[29,30] )[30,31] {[31,32] case[32,36] name[37,38] :[38,39] name[39,42] name[43,44] =[44,45] num[45,46] ;[46,47] return[47,53] name[54,55] }[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,57]
      body[0]: VariableDeclaration[14,22] kind="let"
        declarations: VariableDeclarator[18,21]
          id: Identifier[18,19] name="t"
          init: Literal[20,21] value=1 raw="1"
      body[1]: SwitchStatement[22,56]
        discriminant: Identifier[29,30] name="x"
        cases: SwitchCase[32,55]
          test: Identifier[37,38] name="t"
          consequent[0]: VariableDeclaration[39,47] kind="let"
            declarations: VariableDeclarator[43,46]
              id: Identifier[43,44] name="t"
              init: Literal[45,46] value=2 raw="2"
          consequent[1]: ReturnStatement[47,55]
            argument: Identifier[54,55] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  let t = 1;
  switch (x) {
    case t:
      let t = 2;
      return t;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x){let t=1;switch(x){case t:let t=2;return t}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(t){switch(t){case t:let t=2;return 2}}
```

## prints {"mode":"copy"}: code

```
function f(x){let t=1;switch(x){case t:let t=2;return t}}
```
