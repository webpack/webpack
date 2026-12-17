## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] const[21,26] name[27,28] =[29,30] new[31,34] name[35,36] ;[36,37] return[38,44] name[45,46] ([46,47] )[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExportNamedDeclaration[0,50]
    declaration: FunctionDeclaration[7,50]
      id: Identifier[16,17] name="f"
      body: BlockStatement[19,50]
        body[0]: VariableDeclaration[21,37] kind="const"
          declarations: VariableDeclarator[27,36]
            id: Identifier[27,28] name="r"
            init: NewExpression[31,36]
              callee: Identifier[35,36] name="C"
        body[1]: ReturnStatement[38,48]
          argument: CallExpression[45,48]
            callee: Identifier[45,46] name="r"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  const r = new C();
  return r();
}
```

## prints {"mode":"minify"}: code

```
export function f(){const r=new C;return r()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function f(){return(new C)()}
```

## prints {"mode":"copy"}: code

```
export function f(){ const r = new C; return r() }
```
