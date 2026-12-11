## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] class[13,18] name[19,20] {[21,22] name[23,29] {[30,31] var[32,35] name[36,37] =[38,39] num[40,42] ;[42,43] var[44,47] name[48,49] ;[49,50] }[51,52] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="y"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ClassDeclaration[13,54]
    id: Identifier[19,20] name="x"
    body: ClassBody[21,54]
      body: StaticBlock[23,52]
        body[0]: VariableDeclaration[32,43] kind="var"
          declarations: VariableDeclarator[36,42]
            id: Identifier[36,37] name="x"
            init: Literal[40,42] value=42 raw="42"
        body[1]: VariableDeclaration[44,50] kind="var"
          declarations: VariableDeclarator[48,49]
            id: Identifier[48,49] name="y"
```

## prints {"mode":"beautify"}: code

```
const y = 1;
class x {
  static {
    var x = 42;
    var y;
  }
}
```

## prints {"mode":"minify"}: code

```
const y=1;class x{static{var x=42;var y}}
```

## prints {"mode":"copy"}: code

```
const y = 1;
class x { static { var x = 42; var y; } }

```
