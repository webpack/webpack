## tokenizes: tokens

```
name[0,1] :[1,2] {[2,3] break[3,8] name[9,10] ;[10,11] name[11,14] name[15,16] =[16,17] name[17,23] ([23,24] )[24,25] }[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: LabeledStatement[0,26]
    label: Identifier[0,1] name="a"
    body: BlockStatement[2,26]
      body[0]: BreakStatement[3,11]
        label: Identifier[9,10] name="a"
      body[1]: VariableDeclaration[11,25] kind="let"
        declarations: VariableDeclarator[15,25]
          id: Identifier[15,16] name="x"
          init: CallExpression[17,25]
            callee: Identifier[17,23] name="effect"
```

## prints {"mode":"beautify"}: code

```
a: {
  break a;
  let x = effect();
}
```

## prints {"mode":"minify"}: code

```
a:{break a;let x=effect()}
```

## prints {"mode":"copy"}: code

```
a:{break a;let x=effect()}

```
