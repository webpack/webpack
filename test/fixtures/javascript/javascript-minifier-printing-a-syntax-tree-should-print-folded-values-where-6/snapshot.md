## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] name[17,18] =>[19,21] {[22,23] var[24,27] name[28,29] =[30,31] num[32,34] +/-[35,36] name[37,38] ;[38,39] return[40,46] name[47,48] ;[48,49] }[50,51] ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExportNamedDeclaration[0,52]
    declaration: VariableDeclaration[7,52] kind="const"
      declarations: VariableDeclarator[13,51]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,51]
          params: Identifier[17,18] name="l"
          body: BlockStatement[22,51]
            body[0]: VariableDeclaration[24,39] kind="var"
              declarations: VariableDeclarator[28,38]
                id: Identifier[28,29] name="m"
                init: BinaryExpression[32,38] operator="+"
                  left: Literal[32,34] value=42 raw="42"
                  right: Identifier[37,38] name="l"
            body[1]: ReturnStatement[40,49]
              argument: Identifier[47,48] name="m"
```

## prints {"mode":"beautify"}: code

```
export const f =
  l => {
    var m = 42 + l;
    return m;
  };
```

## prints {"mode":"minify"}: code

```
export const f=l=>{var m=42+l;return m};
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const f=r=>42+r;
```

## prints {"mode":"copy"}: code

```
export const f = l => { var m = 42 + l; return m; };
```
