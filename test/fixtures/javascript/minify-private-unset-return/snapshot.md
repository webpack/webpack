## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] export[7,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] return[29,35] name[36,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="u"
  body[1]: ExportNamedDeclaration[7,40]
    declaration: FunctionDeclaration[14,40]
      id: Identifier[23,24] name="f"
      body: BlockStatement[27,40]
        body: ReturnStatement[29,38]
          argument: Identifier[36,37] name="u"
```

## prints {"mode":"beautify"}: code

```
let u;
export function f() {
  return u;
}
```

## prints {"mode":"minify"}: code

```
let u;export function f(){return u}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export function f(){}
```

## prints {"mode":"copy"}: code

```
let u; export function f() { return u; }

```
