## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] ([9,10] )[10,11] )[11,12] {[13,14] default[15,22] :[22,23] {[24,25] name[26,29] name[30,31] ;[31,32] }[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: SwitchStatement[0,36]
    discriminant: CallExpression[8,11]
      callee: Identifier[8,9] name="a"
    cases: SwitchCase[15,34]
      consequent: BlockStatement[24,34]
        body: VariableDeclaration[26,32] kind="let"
          declarations: VariableDeclarator[30,31]
            id: Identifier[30,31] name="y"
```

## prints {"mode":"beautify"}: code

```
switch (a()) {
  default:
  {
    let y;
  }
}
```

## prints {"mode":"minify"}: code

```
switch(a()){default:{let y}}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a();
```

## prints {"mode":"copy"}: code

```
switch (a()) { default: { let y; } }

```
