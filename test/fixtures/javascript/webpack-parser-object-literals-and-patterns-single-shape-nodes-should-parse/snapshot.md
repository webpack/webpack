## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] ,[16,17] [[18,19] name[19,20] ][20,21] :[21,22] name[23,24] ,[24,25] ...[26,29] name[29,33] }[34,35] =[36,37] name[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: ObjectPattern[6,35]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: Property[11,16] shorthand kind="init"
          key: Identifier[11,12] name="b"
          value: AssignmentPattern[11,16]
            left: Identifier[11,12] name="b"
            right: Literal[15,16] value=1 raw="1"
        properties[2]: Property[18,24] computed kind="init"
          key: Identifier[19,20] name="c"
          value: Identifier[23,24] name="d"
        properties[3]: RestElement[26,33]
          argument: Identifier[29,33] name="rest"
      init: Identifier[38,39] name="o"
```

## prints {"mode":"beautify"}: code

```
const { a, b = 1, [c]: d, ...rest } = o;
```

## prints {"mode":"minify"}: code

```
const{a,b=1,[c]:d,...rest}=o;
```
