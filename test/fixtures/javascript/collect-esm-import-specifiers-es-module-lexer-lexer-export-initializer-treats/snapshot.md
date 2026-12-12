## tokenizes: tokens

```
export[7,13] const[14,19] name[20,21] =[22,23] name[24,25] /[26,27] num[28,29] ,[29,30] name[31,32] =[33,34] num[35,36] ;[36,37] export[44,50] const[51,56] name[57,61] =[62,63] name[64,65] /[66,67] num[68,69] ,[69,70] name[71,72] =[73,74] num[75,76] ;[76,77] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: ExportNamedDeclaration[7,37]
    declaration: VariableDeclaration[14,37] kind="const"
      declarations[0]: VariableDeclarator[20,29]
        id: Identifier[20,21] name="a"
        init: BinaryExpression[24,29] operator="/"
          left: Identifier[24,25] name="π"
          right: Literal[28,29] value=2 raw="2"
      declarations[1]: VariableDeclarator[31,36]
        id: Identifier[31,32] name="b"
        init: Literal[35,36] value=3 raw="3"
  body[1]: ExportNamedDeclaration[44,77]
    declaration: VariableDeclaration[51,77] kind="const"
      declarations[0]: VariableDeclarator[57,69]
        id: Identifier[57,61] name="café"
        init: BinaryExpression[64,69] operator="/"
          left: Identifier[64,65] name="x"
          right: Literal[68,69] value=2 raw="2"
      declarations[1]: VariableDeclarator[71,76]
        id: Identifier[71,72] name="d"
        init: Literal[75,76] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
export const a = π / 2, b = 3;
export const café = x / 2, d = 4;
```

## prints {"mode":"minify"}: code

```
export const a=π/2,b=3;export const café=x/2,d=4;
```

## prints {"mode":"copy"}: code

```

      export const a = π / 2, b = 3;
      export const café = x / 2, d = 4;
    
```
