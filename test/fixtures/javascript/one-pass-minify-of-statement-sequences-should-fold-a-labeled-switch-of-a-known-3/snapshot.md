## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] :[15,16] switch[16,22] ([22,23] num[23,24] )[24,25] {[25,26] case[26,30] num[31,32] :[32,33] name[33,34] ([34,35] )[35,36] ;[36,37] break[37,42] name[43,44] }[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="s"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,46]
      body: LabeledStatement[14,45]
        label: Identifier[14,15] name="A"
        body: SwitchStatement[16,45]
          discriminant: Literal[23,24] value=1 raw="1"
          cases: SwitchCase[26,44]
            test: Literal[31,32] value=2 raw="2"
            consequent[0]: ExpressionStatement[33,37]
              expression: CallExpression[33,36]
                callee: Identifier[33,34] name="x"
            consequent[1]: BreakStatement[37,44]
              label: Identifier[43,44] name="A"
```

## prints {"mode":"beautify"}: code

```
function s(x) {
  A: switch (1) {
    case 2:
      x();
      break A;
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x){A:switch(1){case 2:x();break A}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(c){}
```

## prints {"mode":"copy"}: code

```
function s(x){A:switch(1){case 2:x();break A}}
```
