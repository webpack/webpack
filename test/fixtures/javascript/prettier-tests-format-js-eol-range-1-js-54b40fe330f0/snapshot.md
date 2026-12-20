## tokenizes: tokens

```
class[2,7] name[11,12] {[13,14] name[17,18] ([18,19] )[22,23] {[24,25] }[25,26] }[27,28] name[30,33] name[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ClassDeclaration[2,28]
    id: Identifier[11,12] name="a"
    body: ClassBody[13,28]
      body: MethodDefinition[17,26] kind="method"
        key: Identifier[17,18] name="b"
        value: FunctionExpression[18,26]
          body: BlockStatement[24,26]
  body[1]: VariableDeclaration[30,38] kind="let"
    declarations: VariableDeclarator[37,38]
      id: Identifier[37,38] name="x"
```

## prints {"mode":"beautify"}: code

```
class a {
  b() {}
}

let x;
```

## prints {"mode":"minify"}: code

```
class a{b(){}}let x;
```

## prints {"mode":"copy"}: code

```


class    a {
  b(   ) {}
}

let    x

```
