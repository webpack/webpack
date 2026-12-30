## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] const[21,26] name[27,28] =[29,30] ([31,32] name[32,33] ,[33,34] name[35,36] )[36,37] =>[38,40] name[41,42] ([42,43] name[43,44] ,[44,45] name[46,47] )[47,48] ;[48,49] return[50,56] name[57,58] ([58,59] string[59,65|60,64]="file" ,[65,66] name[67,68] )[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ExportNamedDeclaration[0,71]
    declaration: FunctionDeclaration[7,71]
      id: Identifier[16,17] name="f"
      body: BlockStatement[19,71]
        body[0]: VariableDeclaration[21,49] kind="const"
          declarations: VariableDeclarator[27,48]
            id: Identifier[27,28] name="c"
            init: ArrowFunctionExpression[31,48] expression
              params[0]: Identifier[32,33] name="n"
              params[1]: Identifier[35,36] name="U"
              body: CallExpression[41,48]
                callee: Identifier[41,42] name="g"
                arguments[0]: Identifier[43,44] name="n"
                arguments[1]: Identifier[46,47] name="U"
        body[1]: ReturnStatement[50,69]
          argument: CallExpression[57,69]
            callee: Identifier[57,58] name="c"
            arguments[0]: Literal[59,65] value="file" raw="\"file\""
            arguments[1]: Identifier[67,68] name="h"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  const c = (n, U) => g(n, U);
  return c("file", h);
}
```

## prints {"mode":"minify"}: code

```
export function f(){const c=(n,U)=>g(n,U);return c("file",h)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function f(){return(c=>g("file",c))(h)}
```

## prints {"mode":"copy"}: code

```
export function f(){ const c = (n, U) => g(n, U); return c("file", h) }
```
