## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] in[11,13] name[14,18] )[18,19] name[20,27] ([27,28] name[28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ForInStatement[0,31]
    left: VariableDeclaration[5,10] kind="let"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="x"
    right: Identifier[14,18] name="list"
    body: ExpressionStatement[20,31]
      expression: CallExpression[20,30]
        callee: Identifier[20,27] name="process"
        arguments: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
for (let x in list) process(x);
```

## prints {"mode":"minify"}: code

```
for(let x in list)process(x);
```

## prints {"mode":"copy"}: code

```
for (let x in list) process(x);

```
