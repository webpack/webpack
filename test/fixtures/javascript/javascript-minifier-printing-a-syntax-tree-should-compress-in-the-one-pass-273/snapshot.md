## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] switch[26,32] ([32,33] name[33,34] )[34,35] {[35,36] case[36,40] num[41,42] :[42,43] name[43,44] ([44,45] )[45,46] }[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,48]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: SwitchStatement[26,47]
        discriminant: Identifier[33,34] name="a"
        cases: SwitchCase[36,46]
          test: Literal[41,42] value=1 raw="1"
          consequent: ExpressionStatement[43,46]
            expression: CallExpression[43,46]
              callee: Identifier[43,44] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  switch (a) {
    case 1:
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;switch(a){case 1:g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){if(!a)a===1&&g()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;switch(a){case 1:g()}}
```
