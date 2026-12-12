## tokenizes: tokens

```
name[0,5] :[5,6] {[7,8] name[9,12] name[13,14] ;[14,15] break[16,21] name[22,27] ;[27,28] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: LabeledStatement[0,30]
    label: Identifier[0,5] name="label"
    body: BlockStatement[7,30]
      body[0]: VariableDeclaration[9,15] kind="let"
        declarations: VariableDeclarator[13,14]
          id: Identifier[13,14] name="a"
      body[1]: BreakStatement[16,28]
        label: Identifier[22,27] name="label"
```

## prints {"mode":"beautify"}: code

```
label: {
  let a;
  break label;
}
```

## prints {"mode":"minify"}: code

```
label:{let a;break label}
```

## prints {"mode":"copy"}: code

```
label: { let a; break label; }
```
