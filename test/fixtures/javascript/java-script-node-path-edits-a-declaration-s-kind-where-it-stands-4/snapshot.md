## tokenizes: tokens

```
name[0,1] :[1,2] var[3,6] name[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: LabeledStatement[0,9]
    label: Identifier[0,1] name="l"
    body: VariableDeclaration[3,9] kind="var"
      declarations: VariableDeclarator[7,8]
        id: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
l: var a;
```

## prints {"mode":"minify"}: code

```
l:var a;
```

## prints {"mode":"copy"}: code

```
l: var a;

```
