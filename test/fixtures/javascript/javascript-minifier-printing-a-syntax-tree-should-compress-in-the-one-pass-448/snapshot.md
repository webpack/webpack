## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] var[17,20] name[21,22] =[22,23] num[23,24] }[24,25] name[25,32] .[32,33] name[33,36] ([36,37] name[37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: SwitchStatement[0,25]
    discriminant: Identifier[7,8] name="a"
    cases: SwitchCase[10,24]
      test: Literal[15,16] value=1 raw="1"
      consequent: VariableDeclaration[17,24] kind="var"
        declarations: VariableDeclarator[21,24]
          id: Identifier[21,22] name="x"
          init: Literal[23,24] value=1 raw="1"
  body[1]: ExpressionStatement[25,39]
    expression: CallExpression[25,39]
      callee: MemberExpression[25,36]
        object: Identifier[25,32] name="console"
        property: Identifier[33,36] name="log"
      arguments: Identifier[37,38] name="x"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    var x = 1;
}
console.log(x);
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:var x=1}console.log(x);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a===1)var x=1;console.log(x);
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:var x=1}console.log(x)
```
