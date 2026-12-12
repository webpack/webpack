## tokenizes: tokens

```
name[0,3] {[8,9] name[10,11] }[12,13] =[14,15] {[16,17] name[18,19] :[19,20] num[21,22] }[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,25] kind="let"
    declarations: VariableDeclarator[8,24]
      id: ObjectPattern[8,13]
        properties: Property[10,11] shorthand kind="init"
          key: Identifier[10,11] name="a"
          value: Identifier[10,11] name="a"
      init: ObjectExpression[16,24]
        properties: Property[18,22] kind="init"
          key: Identifier[18,19] name="a"
          value: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let { a } = { a: 1 };
```

## prints {"mode":"minify"}: code

```
let{a}={a:1};
```

## prints {"mode":"copy"}: code

```
let
    { a } = { a: 1 };

```
