## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] ,[9,10] ...[11,14] name[14,18] }[19,20] =[21,22] name[23,26] ;[26,27] const[28,33] [[34,35] name[35,36] ,[36,37] ...[38,41] name[41,47] ][47,48] =[49,50] name[51,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: ObjectPattern[6,20]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: RestElement[11,18]
          argument: Identifier[14,18] name="rest"
      init: Identifier[23,26] name="obj"
  body[1]: VariableDeclaration[28,55] kind="const"
    declarations: VariableDeclarator[34,54]
      id: ArrayPattern[34,48]
        elements[0]: Identifier[35,36] name="b"
        elements[1]: RestElement[38,47]
          argument: Identifier[41,47] name="others"
      init: Identifier[51,54] name="arr"
```

## prints {"mode":"beautify"}: code

```
const { a, ...rest } = obj;
const [b, ...others] = arr;
```

## prints {"mode":"minify"}: code

```
const{a,...rest}=obj;const[b,...others]=arr;
```

## prints {"mode":"copy"}: code

```
const { a, ...rest } = obj; const [b, ...others] = arr;
```
