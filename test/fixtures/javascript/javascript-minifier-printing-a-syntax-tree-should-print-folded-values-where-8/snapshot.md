## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[21,24] name[25,26] =[27,28] new[29,32] name[33,38] ([38,39] )[39,40] ;[40,41] return[42,48] name[49,50] .[50,51] name[51,56] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ExportNamedDeclaration[0,58]
    declaration: FunctionDeclaration[7,58]
      id: Identifier[16,17] name="g"
      body: BlockStatement[19,58]
        body[0]: VariableDeclaration[21,41] kind="var"
          declarations: VariableDeclarator[25,40]
            id: Identifier[25,26] name="x"
            init: NewExpression[29,40]
              callee: Identifier[33,38] name="Error"
        body[1]: ReturnStatement[42,56]
          argument: MemberExpression[49,56]
            object: Identifier[49,50] name="x"
            property: Identifier[51,56] name="stack"
```

## prints {"mode":"beautify"}: code

```
export function g() {
  var x = new Error();
  return x.stack;
}
```

## prints {"mode":"minify"}: code

```
export function g(){var x=new Error;return x.stack}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export function g(){return Error().stack}
```

## prints {"mode":"copy"}: code

```
export function g(){ var x = new Error(); return x.stack }
```
