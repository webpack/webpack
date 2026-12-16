## tokenizes: tokens

```
class[3,8] name[12,13] {[14,15] name[18,19] ([19,20] )[23,24] {[25,26] }[26,27] }[28,29] name[31,34] name[38,39] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ClassDeclaration[3,29]
    id: Identifier[12,13] name="a"
    body: ClassBody[14,29]
      body: MethodDefinition[18,27] kind="method"
        key: Identifier[18,19] name="b"
        value: FunctionExpression[19,27]
          body: BlockStatement[25,27]
  body[1]: VariableDeclaration[31,39] kind="let"
    declarations: VariableDeclarator[38,39]
      id: Identifier[38,39] name="x"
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
