## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] const[21,26] name[27,28] =[29,30] new[31,34] name[35,36] ;[36,37] name[38,39] ([39,40] name[40,41] )[41,42] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExportNamedDeclaration[0,44]
    declaration: FunctionDeclaration[7,44]
      id: Identifier[16,17] name="f"
      body: BlockStatement[19,44]
        body[0]: VariableDeclaration[21,37] kind="const"
          declarations: VariableDeclarator[27,36]
            id: Identifier[27,28] name="r"
            init: NewExpression[31,36]
              callee: Identifier[35,36] name="C"
        body[1]: ExpressionStatement[38,42]
          expression: CallExpression[38,42]
            callee: Identifier[38,39] name="h"
            arguments: Identifier[40,41] name="r"
```

## prints {"mode":"beautify"}: code

```
export function f() {
  const r = new C();
  h(r);
}
```

## prints {"mode":"minify"}: code

```
export function f(){const r=new C;h(r)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function f(){let n=new C;h(n)}
```

## prints {"mode":"copy"}: code

```
export function f(){ const r = new C; h(r) }
```
