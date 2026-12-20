## tokenizes: tokens

```
var[0,3] [[4,5] {[5,6] name[7,8] ,[8,9] name[10,11] }[12,13] ,[13,14] ...[15,18] name[18,19] ][19,20] =[21,22] name[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,24]
      id: ArrayPattern[4,20]
        elements[0]: ObjectPattern[5,13]
          properties[0]: Property[7,8] shorthand kind="init"
            key: Identifier[7,8] name="a"
            value: Identifier[7,8] name="a"
          properties[1]: Property[10,11] shorthand kind="init"
            key: Identifier[10,11] name="b"
            value: Identifier[10,11] name="b"
        elements[1]: RestElement[15,19]
          argument: Identifier[18,19] name="c"
      init: Identifier[23,24] name="d"
```

## prints {"mode":"beautify"}: code

```
var [{ a, b }, ...c] = d;
```

## prints {"mode":"minify"}: code

```
var[{a,b},...c]=d;
```

## prints {"mode":"copy"}: code

```
var [{ a, b }, ...c] = d
```
