## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] export[7,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] return[29,35] name[36,37] ==/!=/===/!==[38,41] void[42,46] num[47,48] ;[48,49] }[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="u"
  body[1]: ExportNamedDeclaration[7,51]
    declaration: FunctionDeclaration[14,51]
      id: Identifier[23,24] name="f"
      body: BlockStatement[27,51]
        body: ReturnStatement[29,49]
          argument: BinaryExpression[36,48] operator="==="
            left: Identifier[36,37] name="u"
            right: UnaryExpression[42,48] prefix operator="void"
              argument: Literal[47,48] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let u;
export function f() {
  return u === void 0;
}
```

## prints {"mode":"minify"}: code

```
let u;export function f(){return u===void 0}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export function f(){return!0}
```

## prints {"mode":"copy"}: code

```
let u; export function f() { return u === void 0; }

```
