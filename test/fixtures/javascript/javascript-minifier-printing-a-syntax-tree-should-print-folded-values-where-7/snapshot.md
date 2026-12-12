## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[21,24] name[25,26] =[27,28] import[29,35] .[35,36] name[36,40] ;[40,41] name[42,43] .[43,44] name[44,47] ([47,48] )[48,49] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExportNamedDeclaration[0,51]
    declaration: FunctionDeclaration[7,51]
      id: Identifier[16,17] name="g"
      body: BlockStatement[19,51]
        body[0]: VariableDeclaration[21,41] kind="var"
          declarations: VariableDeclarator[25,40]
            id: Identifier[25,26] name="x"
            init: MetaProperty[29,40]
              meta: Identifier[29,35] name="import"
              property: Identifier[36,40] name="meta"
        body[1]: ExpressionStatement[42,49]
          expression: CallExpression[42,49]
            callee: MemberExpression[42,47]
              object: Identifier[42,43] name="x"
              property: Identifier[44,47] name="url"
```

## prints {"mode":"beautify"}: code

```
export function g() {
  var x = import.meta;
  x.url();
}
```

## prints {"mode":"minify"}: code

```
export function g(){var x=import.meta;x.url()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function g(){import.meta.url()}
```

## prints {"mode":"copy"}: code

```
export function g(){ var x = import.meta; x.url() }
```
